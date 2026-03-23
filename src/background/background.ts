// Background service worker
// Opens the scanner page when extension icon is clicked

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({
    url: chrome.runtime.getURL("scanner.html"),
  });
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "POSTS_UPDATED") {
    console.log("Posts updated:", message.count);
    sendResponse({ success: true });
  }
  return true;
});
