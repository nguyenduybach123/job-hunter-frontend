// background.ts

type MessageType = 'START_SCAN' | 'STOP_SCAN' | 'SCAN_STARTED' | 'SCAN_PROGRESS' | 'SCAN_DONE' | 'SCAN_ERROR'

interface ScanMessage {
  type: MessageType
  payload?: any
}

interface ScanJob {
  id: string
  url: string
  tabId?: number
}

const FACEBOOK_URL = 'https://www.facebook.com'

// Queue + Active jobs
const scanQueue: ScanJob[] = []
const activeJobs = new Map<number, ScanJob>() // tabId -> job

const MAX_CONCURRENT = 2 // ⚠️ chỉnh 2-3 thôi

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL('index.html') })
})

chrome.runtime.onMessage.addListener((message: ScanMessage, sender) => {
  console.log('[Background] Received message:', message.type, message.payload)

  switch (message.type) {
    case 'START_SCAN': {
      const { id, url } = message.payload || {}
      if (!id) {
        console.error('[Background] START_SCAN missing id')
        return true
      }

      console.log(`[Background] Queuing scan job ${id} for ${url || FACEBOOK_URL}`)

      scanQueue.push({
        id,
        url: url || FACEBOOK_URL
      })

      processQueue()
      break
    }

    case 'STOP_SCAN': {
      console.log('[Background] Stopping scan:', message.payload?.id)
      handleStopScan(message.payload?.id)
      break
    }

    // Forward events
    case 'SCAN_STARTED':
    case 'SCAN_PROGRESS':
    case 'SCAN_DONE':
    case 'SCAN_ERROR': {
      const tabId = sender.tab?.id
      if (!tabId) {
        console.warn('[Background] Message from unknown tab')
        return true
      }

      const job = activeJobs.get(tabId)
      if (!job) {
        console.warn(`[Background] No active job for tab ${tabId}`)
        return true
      }

      // forward về FE
      console.log(`[Background] Forwarding ${message.type} for job ${job.id}`)
      chrome.runtime
        .sendMessage({
          type: message.type,
          groupId: job.id,
          payload: message.payload
        })
        .catch((err) => {
          console.warn('[Background] Failed to forward message to frontend:', err.message)
        })

      // nếu xong → cleanup + chạy tiếp queue
      if (message.type === 'SCAN_DONE' || message.type === 'SCAN_ERROR') {
        console.log(`[Background] Job ${job.id} completed with status ${message.type}`)
        cleanupJob(tabId)
        processQueue()
      }

      break
    }

    default:
      console.log('[Background] Unknown message type:', message.type)
      break
  }

  return true
})

/**
 * Process queue (parallel)
 */
function processQueue() {
  while (activeJobs.size < MAX_CONCURRENT && scanQueue.length > 0) {
    const job = scanQueue.shift()
    if (!job) return

    runJob(job)
  }
}

/**
 * Run 1 job
 */
async function runJob(job: ScanJob) {
  try {
    // Check if chrome.scripting is available
    if (!chrome.scripting) {
      throw new Error('chrome.scripting API is not available. Make sure the extension has proper permissions.')
    }

    const tab = await chrome.tabs.create({
      url: job.url,
      active: false
    })

    if (!tab.id) throw new Error('Cannot create tab')

    job.tabId = tab.id
    activeJobs.set(tab.id, job)

    console.log(`[Background] Waiting for tab ${tab.id} to load...`)
    await waitForTabLoad(tab.id)

    console.log(`[Background] Injecting content script into tab ${tab.id}...`)
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    })

    console.log(`[Background] Sending START_SCAN message to tab ${tab.id}...`)
    chrome.tabs.sendMessage(tab.id, {
      type: 'START_SCAN',
      payload: { jobId: job.id }
    })
  } catch (err) {
    console.error('[Background] Error in runJob:', err)

    chrome.runtime.sendMessage({
      type: 'SCAN_ERROR',
      groupId: job.id,
      payload: String(err)
    })

    if (job.tabId) {
      cleanupJob(job.tabId)
    }

    // Continue processing queue even if this job failed
    processQueue()
  }
}

/**
 * Stop scan
 */
function handleStopScan(groupId?: string) {
  activeJobs.forEach((job, tabId) => {
    if (!groupId || job.id === groupId) {
      chrome.tabs.sendMessage(tabId, { type: 'STOP_SCAN' })
      cleanupJob(tabId)
    }
  })

  processQueue()
}

/**
 * Cleanup 1 job
 */
function cleanupJob(tabId: number) {
  if (activeJobs.has(tabId)) {
    chrome.tabs.remove(tabId)
    activeJobs.delete(tabId)
  }
}

/**
 * Wait for tab load
 */
function waitForTabLoad(tabId: number): Promise<void> {
  return new Promise((resolve) => {
    const listener = (updatedTabId: number, changeInfo: chrome.tabs.OnUpdatedInfo) => {
      if (updatedTabId === tabId && changeInfo.status === 'complete') {
        chrome.tabs.onUpdated.removeListener(listener)

        // delay cho Facebook load
        setTimeout(resolve, 3000)
      }
    }

    chrome.tabs.onUpdated.addListener(listener)
  })
}
