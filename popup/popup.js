const api = typeof browser !== 'undefined' ? browser : chrome;

document.getElementById("toggleBtn").addEventListener("click", () => {
	api.storage.sync.get("enabled", ({ enabled } = {}) => {
		const newState = !enabled;
		api.storage.sync.set({ enabled: newState });

		api.tabs.query({ active: true, currentWindow: true }, (tabs) => {
			const tabId = tabs[0].id;

			api.tabs.sendMessage(tabId, {
			action: "toggle",
			enabled: newState
			});
		});
	});
});

