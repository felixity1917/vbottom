let styleTag;

const api = typeof browser !== 'undefined' ? browser : chrome;

api.storage.sync.get("enabled", ({ enabled } = {}) => {
	if (enabled) applyStyle();
});

function applyStyle() {
	if (!styleTag) {
		styleTag = document.createElement("link");
		styleTag.rel = "stylesheet";
		styleTag.href = api.runtime.getURL("content/style.css");
		document.head.appendChild(styleTag);
		console.log("Style tag appended.");
	}
}

function removeStyle() {
	if (styleTag) {
		styleTag.remove();
		styleTag = null;
	}
}

api.runtime.onMessage.addListener((message) => {
	if (message.action === "toggle") {
		if (message.enabled) {
			applyStyle();
			console.log("Style Applied.");
		}
		else {
			removeStyle();
			console.log("Style Removed.");
		}
	}
});
