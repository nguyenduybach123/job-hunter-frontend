/**
 * Facebook Post Scanner - Content Script
 * Scans Facebook feed, extracts posts with job-related keywords, and saves to storage
 */

import type { Post } from '../types/post'
import { ScannerOverlay } from './overlay'

type MessageType = 'START_SCAN' | 'STOP_SCAN' | 'SCAN_STARTED' | 'SCAN_PROGRESS' | 'SCAN_DONE' | 'SCAN_ERROR'

interface AutoScrollState {
  isRunning: boolean
  scrollCount: number
  consecutiveNoNewPosts: number
  lastPostCount: number
  totalPostsScanned: number
  isPaused: boolean
  isStopped: boolean
}

interface ScanContext {
  jobId: string
  processedPosts: Set<string>
  autoScrollState: AutoScrollState
  isScanning: boolean
  overlay: ScannerOverlay | null
}

interface ScanProgressPayload {
  progress: number
  total: number
  matched: number
  scrolls: number
}

interface ScanMessage {
  type: MessageType
  payload?: any
}

// Keywords to search for (in lowercase)
const KEYWORDS = ['tuyển dụng', 'job', 'intern']

// Auto-scroll configuration
const AUTO_SCROLL_CONFIG = {
  enabled: true, // Bật/tắt auto-scroll
  maxScrolls: 100, // Số lần scroll tối đa
  scrollInterval: 2000, // Thời gian giữa mỗi lần scroll (ms)
  scrollDistance: 800, // Khoảng cách scroll mỗi lần (px)
  stopIfNoNewPosts: 20, // Dừng nếu 3 lần scroll liên tiếp không có post mới
  minPostsBeforeScroll: 5 // Tối thiểu posts phải scan trước khi scroll
}

// Current scan context (one per tab)
let context: ScanContext | null = null

function createContext(jobId: string): ScanContext {
  return {
    jobId,
    processedPosts: new Set<string>(),
    isScanning: false,
    overlay: null,
    autoScrollState: {
      isRunning: false,
      scrollCount: 0,
      consecutiveNoNewPosts: 0,
      lastPostCount: 0,
      totalPostsScanned: 0,
      isPaused: false,
      isStopped: false
    }
  }
}

/**
 * Generate a unique ID for a post based on its content
 */
function generatePostId(text: string): string {
  // Simple hash function
  let hash = 0
  for (let i = 0; i < text.length; i++) {
    const char = text.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36)
}

/**
 * Extract post link from the post element
 */
function extractPostLink(postElement: Element): string {
  // Try different methods to find the post link

  // Method 1: Look for timestamp link (most reliable)
  const timestampLinks = postElement.querySelectorAll(
    'a[href*="/posts/"], a[href*="/permalink/"], a[href*="/story.php"]'
  )
  for (const link of Array.from(timestampLinks)) {
    const href = (link as HTMLAnchorElement).href
    if (href && !href.includes('/groups/') && !href.includes('/photo/')) {
      return href.split('?')[0] // Remove query params
    }
  }

  // Method 2: Look for any link with aria-label containing time
  const timeLinks = postElement.querySelectorAll('a[aria-label*="giờ"], a[aria-label*="phút"], a[aria-label*="ngày"]')
  if (timeLinks.length > 0) {
    const href = (timeLinks[0] as HTMLAnchorElement).href
    if (href) return href.split('?')[0]
  }

  // Method 3: Fallback - current page URL
  return window.location.href
}

function extractPostEmail(postElement: Element): string | undefined {
  // 1. Method: mailto links (reliable)
  const mailtoLinks = postElement.querySelectorAll('a[href^="mailto:"]')
  if (mailtoLinks.length > 0) {
    const href = (mailtoLinks[0] as HTMLAnchorElement).href
    return href.replace(/^mailto:/, '').split('?')[0]
  }

  // 2. Method: scan text content for email
  const text = postElement.textContent
  if (!text) return undefined

  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)

  if (emailMatch) {
    return emailMatch[0]
  }

  return undefined
}

/**
 * Extract author name from post
 */
function extractAuthor(postElement: Element): string | undefined {
  // Look for h2, h3, or strong tags that typically contain author name
  const authorElements = postElement.querySelectorAll('h2 a, h3 a, h4 a, strong a')
  if (authorElements.length > 0) {
    const text = (authorElements[0] as HTMLElement).innerText
    if (text && text.length < 100) return text // Reasonable name length
  }
  return undefined
}

/**
 * Extract timestamp from post
 */
function parseVietnameseTime(text: string): Date | undefined {
  const now = new Date()
  text = text.toLowerCase()

  // 1. "x phút trước"
  const minutesMatch = text.match(/(\d+)\s*phút/)
  if (minutesMatch) {
    const minutes = Number(minutesMatch[1])
    return new Date(now.getTime() - minutes * 60 * 1000)
  }

  // 2. "x giờ trước"
  const hoursMatch = text.match(/(\d+)\s*giờ/)
  if (hoursMatch) {
    const hours = Number(hoursMatch[1])
    return new Date(now.getTime() - hours * 60 * 60 * 1000)
  }

  // 3. "x ngày trước"
  const daysMatch = text.match(/(\d+)\s*ngày/)
  if (daysMatch) {
    const days = Number(daysMatch[1])
    return new Date(now.getTime() - days * 24 * 60 * 60 * 1000)
  }

  // 4. "hôm qua lúc 14:30"
  if (text.includes('hôm qua')) {
    const timeMatch = text.match(/(\d{1,2}):(\d{2})/)
    const date = new Date(now)
    date.setDate(now.getDate() - 1)

    if (timeMatch) {
      date.setHours(Number(timeMatch[1]))
      date.setMinutes(Number(timeMatch[2]))
    } else {
      date.setHours(0, 0, 0, 0)
    }

    return date
  }

  // 5. "25 tháng 3 lúc 09:15"
  const fullDateMatch = text.match(/(\d{1,2})\s*tháng\s*(\d{1,2})(?:.*?(\d{1,2}):(\d{2}))?/)

  if (fullDateMatch) {
    const day = Number(fullDateMatch[1])
    const month = Number(fullDateMatch[2]) - 1
    const hours = Number(fullDateMatch[3] || 0)
    const minutes = Number(fullDateMatch[4] || 0)

    const year = now.getFullYear()

    return new Date(year, month, day, hours, minutes)
  }

  return undefined
}

function extractTimestamp(postElement: Element): Date | undefined {
  const timeElements = postElement.querySelectorAll(
    '[aria-label*="giờ"], [aria-label*="phút"], [aria-label*="ngày"], abbr'
  )

  if (timeElements.length === 0) return undefined

  const raw = timeElements[0].getAttribute('aria-label') || (timeElements[0] as HTMLElement).innerText

  if (!raw) return undefined

  return parseVietnameseTime(raw)
}

/**
 * Scan Facebook feed for posts and save to storage
 */
async function scanFacebookPosts(ctx: ScanContext): Promise<void> {
  console.log(`🔍 Starting Facebook post scan for job: ${ctx.jobId}`)

  // Find all post elements
  const postElements = document.querySelectorAll<HTMLDivElement>('div[role="article"]')

  console.log(`📊 Total posts found: ${postElements.length}`)

  if (postElements.length === 0) {
    console.log("⚠️ No posts found. Make sure you're on the Facebook feed.")
    return
  }

  const newPosts: Post[] = []
  let totalMatchingPosts = 0

  // Process each post
  postElements.forEach((postElement) => {
    const postText = postElement.innerText
    const lowerCaseText = postText.toLowerCase()

    // Check for keywords
    const foundKeywords = KEYWORDS.filter((keyword) => lowerCaseText.includes(keyword))

    if (foundKeywords.length > 0) {
      totalMatchingPosts++
      const postId = generatePostId(postText)

      // Skip if already processed
      if (ctx.processedPosts.has(postId)) {
        return
      }

      ctx.processedPosts.add(postId)

      const post: Post = {
        id: postId,
        content: postText,
        link: extractPostLink(postElement),
        author: extractAuthor(postElement),
        email: extractPostEmail(postElement),
        createdAt: extractTimestamp(postElement)?.toISOString() || new Date().toISOString(),
        updatedAt: new Date(),
        keywords: foundKeywords
      }

      newPosts.push(post)
    }
  })

  // Update auto-scroll state
  if (newPosts.length === 0 && ctx.autoScrollState.isRunning) {
    ctx.autoScrollState.consecutiveNoNewPosts++
  } else if (newPosts.length > 0) {
    ctx.autoScrollState.consecutiveNoNewPosts = 0
  }

  if (newPosts.length > 0) {
    await savePosts(newPosts)
    ctx.autoScrollState.totalPostsScanned += newPosts.length
    console.log(`✅ Saved ${newPosts.length} new posts with keywords`)
    console.log(`📈 Total unique posts scanned: ${ctx.autoScrollState.totalPostsScanned}`)

    // Update overlay if running
    if (ctx.overlay && ctx.autoScrollState.isRunning) {
      const totalPosts = postElements.length
      ctx.overlay.updateStats(totalPosts, ctx.autoScrollState.totalPostsScanned, ctx.autoScrollState.scrollCount)
    }
  } else {
    console.log(`ℹ️ No new posts found with keywords (${totalMatchingPosts} matching posts already processed)`)

    // Update overlay even if no new posts
    if (ctx.overlay && ctx.autoScrollState.isRunning) {
      const totalPosts = postElements.length
      ctx.overlay.updateStats(totalPosts, ctx.autoScrollState.totalPostsScanned, ctx.autoScrollState.scrollCount)
    }
  }

  emitProgress(ctx)

  console.log('✨ Scan complete!')
}

/**
 * Save posts to chrome.storage.local
 */
async function savePosts(newPosts: Post[]): Promise<void> {
  try {
    // Get existing posts
    const result = await chrome.storage.local.get(['posts'])
    const existingPosts: Post[] = (result.posts as Post[]) || []

    // Combine and deduplicate
    const postMap = new Map<string, Post>()

    // Add existing posts
    existingPosts.forEach((post) => {
      postMap.set(post.id, post)
    })

    // Add new posts (will overwrite if ID exists)
    newPosts.forEach((post) => {
      postMap.set(post.id, post)
    })

    const allPosts = Array.from(postMap.values())

    // Save to storage
    await chrome.storage.local.set({ posts: allPosts })

    // Notify background script
    chrome.runtime.sendMessage({
      type: 'POSTS_UPDATED',
      count: allPosts.length
    })

    console.log(`💾 Total posts in storage: ${allPosts.length}`)
  } catch (error) {
    console.error('Error saving posts:', error)
  }
}

/**
 * Auto-scroll to load more posts
 */
async function autoScroll(ctx: ScanContext): Promise<void> {
  if (!AUTO_SCROLL_CONFIG.enabled) {
    console.log('[Content] ⏸️ Auto-scroll is disabled')
    return
  }

  if (ctx.autoScrollState.isRunning) {
    console.log('[Content] 🔄 Auto-scroll already running')
    return
  }

  // Create and show overlay
  ctx.overlay = new ScannerOverlay()
  ctx.overlay.show()
  ctx.overlay.updateProgress(0, AUTO_SCROLL_CONFIG.maxScrolls)

  // Setup overlay callbacks
  ctx.overlay.onPause(() => {
    ctx.autoScrollState.isPaused = !ctx.autoScrollState.isPaused
    if (ctx.autoScrollState.isPaused) {
      console.log('[Content] ⏸️ Auto-scroll paused by user')
    } else {
      console.log('[Content] ▶️ Auto-scroll resumed by user')
    }
  })

  ctx.overlay.onStop(() => {
    ctx.autoScrollState.isStopped = true
    console.log('[Content] 🛑 Auto-scroll stopped by user')
  })

  ctx.autoScrollState.isRunning = true
  ctx.autoScrollState.scrollCount = 0
  ctx.autoScrollState.consecutiveNoNewPosts = 0
  ctx.autoScrollState.totalPostsScanned = ctx.processedPosts.size
  ctx.autoScrollState.isPaused = false
  ctx.autoScrollState.isStopped = false

  console.log(`🚀 Starting auto-scroll for job: ${ctx.jobId}`)
  console.log(
    `⚙️ Config: Max ${AUTO_SCROLL_CONFIG.maxScrolls} scrolls, ${AUTO_SCROLL_CONFIG.scrollInterval}ms interval`
  )

  return new Promise((resolve) => {
    const scrollInterval = setInterval(async () => {
      // Check if user stopped
      if (ctx.autoScrollState.isStopped) {
        clearInterval(scrollInterval)
        ctx.autoScrollState.isRunning = false
        console.log('[Content] 🛑 Auto-scroll stopped by user')
        resolve()
        return
      }

      // Check if paused
      if (ctx.autoScrollState.isPaused) {
        console.log('⏸️ Auto-scroll paused, waiting...')
        return
      }

      // Check stop conditions
      if (ctx.autoScrollState.scrollCount >= AUTO_SCROLL_CONFIG.maxScrolls) {
        clearInterval(scrollInterval)
        ctx.autoScrollState.isRunning = false
        const totalPosts = document.querySelectorAll('div[role="article"]').length
        console.log(`🏁 Auto-scroll completed: Reached max scrolls (${AUTO_SCROLL_CONFIG.maxScrolls})`)
        console.log(`✅ Total posts scanned: ${ctx.autoScrollState.totalPostsScanned}`)
        ctx.overlay?.complete(totalPosts, ctx.autoScrollState.totalPostsScanned)
        return
      }

      if (ctx.autoScrollState.consecutiveNoNewPosts >= AUTO_SCROLL_CONFIG.stopIfNoNewPosts) {
        clearInterval(scrollInterval)
        ctx.autoScrollState.isRunning = false
        const totalPosts = document.querySelectorAll('div[role="article"]').length
        console.log(`🏁 Auto-scroll stopped: No new posts after ${AUTO_SCROLL_CONFIG.stopIfNoNewPosts} scrolls`)
        console.log(`✅ Total posts scanned: ${ctx.autoScrollState.totalPostsScanned}`)
        ctx.overlay?.complete(totalPosts, ctx.autoScrollState.totalPostsScanned)
        return
      }

      // Check if reached bottom
      const scrollHeight = document.documentElement.scrollHeight
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const clientHeight = document.documentElement.clientHeight

      if (scrollTop + clientHeight >= scrollHeight - 100) {
        clearInterval(scrollInterval)
        ctx.autoScrollState.isRunning = false
        const totalPosts = document.querySelectorAll('div[role="article"]').length
        console.log(`🏁 Auto-scroll completed: Reached bottom of page`)
        console.log(`✅ Total posts scanned: ${ctx.autoScrollState.totalPostsScanned}`)
        ctx.overlay?.complete(totalPosts, ctx.autoScrollState.totalPostsScanned)
        return
      }

      // Scroll down
      ctx.autoScrollState.scrollCount++
      window.scrollBy({
        top: AUTO_SCROLL_CONFIG.scrollDistance,
        behavior: 'smooth'
      })

      console.log(`📜 Auto-scroll ${ctx.autoScrollState.scrollCount}/${AUTO_SCROLL_CONFIG.maxScrolls} - Scrolling...`)

      // Update overlay progress
      const totalPosts = document.querySelectorAll('div[role="article"]').length
      ctx.overlay?.updateProgress(ctx.autoScrollState.scrollCount, AUTO_SCROLL_CONFIG.maxScrolls)
      ctx.overlay?.updateStats(totalPosts, ctx.autoScrollState.totalPostsScanned, ctx.autoScrollState.scrollCount)

      // Wait a bit for posts to load, then scan
      await new Promise((resolve) => setTimeout(resolve, 1500))
      await scanFacebookPosts(ctx)
    }, AUTO_SCROLL_CONFIG.scrollInterval)
  })
}

function emitProgress(ctx: ScanContext) {
  const totalPosts = document.querySelectorAll('div[role="article"]').length

  chrome.runtime.sendMessage({
    type: 'SCAN_PROGRESS',
    payload: {
      jobId: ctx.jobId,
      progress: Math.round((ctx.autoScrollState.scrollCount / AUTO_SCROLL_CONFIG.maxScrolls) * 100),
      total: totalPosts,
      matched: ctx.autoScrollState.totalPostsScanned,
      scrolls: ctx.autoScrollState.scrollCount
    }
  })
}

/**
 * Main scan flow (controlled externally)
 */
async function runScanFlow(ctx: ScanContext) {
  if (ctx.isScanning) {
    console.log(`⚠️ Job ${ctx.jobId} is already scanning`)
    return
  }

  ctx.isScanning = true
  ctx.autoScrollState.isStopped = false

  chrome.runtime.sendMessage({
    type: 'SCAN_STARTED',
    payload: { jobId: ctx.jobId }
  })

  try {
    await scanFacebookPosts(ctx)

    if (AUTO_SCROLL_CONFIG.enabled) {
      await autoScroll(ctx)

      const result = await chrome.storage.local.get(['posts'])
      const existingPosts: Post[] = (result.posts as Post[]) || []

      chrome.runtime.sendMessage({
        type: 'SCAN_DONE',
        payload: {
          jobId: ctx.jobId,
          total: ctx.autoScrollState.totalPostsScanned,
          results: existingPosts
        }
      })
    }
  } catch (err) {
    chrome.runtime.sendMessage({
      type: 'SCAN_ERROR',
      payload: {
        jobId: ctx.jobId,
        message: String(err),
        posts: ctx.autoScrollState.totalPostsScanned
      }
    })
  } finally {
    ctx.isScanning = false
  }
}
/**
 * LISTEN COMMAND FROM BACKGROUND
 */
chrome.runtime.onMessage.addListener((message: ScanMessage) => {
  switch (message.type) {
    case 'START_SCAN': {
      const jobId = message.payload?.jobId
      if (!jobId) {
        console.error('[Content] ⚠️ START_SCAN received without jobId')
        return
      }

      // Prevent duplicate scan in same tab
      if (context && context.isScanning) {
        console.warn(`⚠️ Job ${context.jobId} is already running in this tab. Ignoring new scan request.`)
        return
      }

      // Create fresh context for new job
      context = createContext(jobId)
      console.log(`[Content] Created new scan context for job: ${jobId}`)

      runScanFlow(context)
      break
    }

    case 'STOP_SCAN': {
      if (!context) {
        console.warn('⚠️ STOP_SCAN received but no active scan')
        return
      }

      console.log(`🛑 Stopping scan for job: ${context.jobId}`)
      context.autoScrollState.isStopped = true
      context.isScanning = false

      // Clean up overlay
      if (context.overlay) {
        context.overlay = null
      }
      break
    }
  }

  return true
})

// Manual scroll detection (backup)
let scrollTimeout: number
window.addEventListener('scroll', () => {
  if (!context || context.autoScrollState.isRunning) return // Skip if no context or auto-scrolling

  clearTimeout(scrollTimeout)
  scrollTimeout = window.setTimeout(() => {
    if (!context) return
    console.log(`\n🔄 Manual scroll detected for job ${context.jobId}, re-scanning...`)
    scanFacebookPosts(context)
  }, 2000)
})

// Also scan when tab becomes visible (user switches back)
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && context) {
    console.log(`\n👁️ Tab visible for job ${context.jobId}, re-scanning...`)
    scanFacebookPosts(context)
  }
})
