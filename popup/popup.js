document.getElementById("toggleBtn").addEventListener("click", () => {
  chrome.storage.sync.get("enabled", ({ enabled }) => {
    const newState = !enabled;
    chrome.storage.sync.set({ enabled: newState });
    
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: "toggle",
        enabled: newState
      });
    });
  });
});
