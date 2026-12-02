// content_script.js - Capture current page text selection for keyboard shortcut
(() => {
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  if (active?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(active?.tagName || "")) return;
  const selection = window.getSelection().toString().trim();
  if (selection) {
    chrome.runtime.sendMessage({ type: "SELECTION_FROM_CONTENT_SCRIPT", text: selection }, () => {
      if (chrome.runtime.lastError) {
        // Ignore transient runtime errors when page context closes
      }
    });
  }
})();
