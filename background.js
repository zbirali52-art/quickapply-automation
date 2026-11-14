// background.js - Service Worker for QuickApply

importScripts("default-profile.js");

// On install, initialize default profile with Zabir Ali's resume data
chrome.runtime.onInstalled.addListener((details) => {
  chrome.storage.local.get(["userProfile"], (result) => {
    if (!result.userProfile) {
      chrome.storage.local.set({ userProfile: DEFAULT_PROFILE }, () => {
        console.log("[QuickApply] Initialized default profile for Zabir Ali.");
      });
    }
  });
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "openOptions") {
    chrome.runtime.openOptionsPage();
    sendResponse({ success: true });
  } else if (message.action === "updateBadge") {
    if (sender.tab && sender.tab.id) {
      const count = message.count || 0;
      chrome.action.setBadgeText({
        tabId: sender.tab.id,
        text: count > 0 ? String(count) : ""
      });
      chrome.action.setBadgeBackgroundColor({
        tabId: sender.tab.id,
        color: "#2563eb"
      });
    }
    sendResponse({ success: true });
  }
  return true;
});
