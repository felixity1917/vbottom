let styleTag;

chrome.storage.sync.get("enabled", ({ enabled }) => {
  if (enabled) applyStyle();
});

function applyStyle() {
  if (!styleTag) {
    styleTag = document.createElement("link");
    styleTag.rel = "stylesheet";
    styleTag.href = chrome.runtime.getURL("content/style.css");
    document.head.appendChild(styleTag);
  }
}

function removeStyle() {
  if (styleTag) {
    styleTag.remove();
    styleTag = null;
  }
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "toggle") {
    if (message.enabled) applyStyle();
    else removeStyle();
  }
});
