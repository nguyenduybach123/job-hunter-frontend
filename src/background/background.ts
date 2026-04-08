// background.ts

type MessageType = 'START_SCAN' | 'STOP_SCAN' | 'SCAN_STARTED' | 'SCAN_PROGRESS' | 'SCAN_DONE' | 'SCAN_ERROR'

interface ScanMessage {
  type: MessageType
  payload?: any
}

const FACEBOOK_URL = 'https://www.facebook.com'
let scanningTabId: number | null = null

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({ url: chrome.runtime.getURL('index.html') })
})

chrome.runtime.onMessage.addListener((message: ScanMessage, sender, sendResponse) => {
  switch (message.type) {
    case 'START_SCAN':
      handleStartScan(message.payload?.url || FACEBOOK_URL)
      break
    case 'STOP_SCAN':
      handleStopScan()
      break
    // Forward all scan events from content to UI
    case 'SCAN_STARTED':
    case 'SCAN_PROGRESS':
    case 'SCAN_DONE':
    case 'SCAN_ERROR':
      chrome.runtime.sendMessage(message)
      break
    default:
      break
  }
  return true
})

async function handleStartScan(url: string) {
  try {
    const tab = await chrome.tabs.create({
      url,
      active: false // chạy ẩn
    })

    if (!tab.id) throw new Error('Cannot create tab')

    await waitForTabLoad(tab.id)

    // inject content script (QUAN TRỌNG)
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    })

    scanningTabId = tab.id

    chrome.tabs.sendMessage(tab.id, {
      type: 'START_SCAN'
    })
  } catch (err) {
    chrome.runtime.sendMessage({
      type: 'SCAN_ERROR',
      payload: String(err)
    })
  }
}

async function handleStopScan() {
  if (scanningTabId == null) return
  chrome.tabs.sendMessage(scanningTabId, { type: 'STOP_SCAN' })
  chrome.runtime.sendMessage({ type: 'SCAN_DONE' })
  scanningTabId = null
}

function waitForTabLoad(tabId: number): Promise<void> {
  return new Promise((resolve) => {
    const listener = (updatedTabId: number, changeInfo: chrome.tabs.OnUpdatedInfo) => {
      if (updatedTabId === tabId && changeInfo.status === 'complete') {
        chrome.tabs.onUpdated.removeListener(listener)
        resolve()
      }
    }
    chrome.tabs.onUpdated.addListener(listener)
  })
}
