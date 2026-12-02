// Runtime message routing for capture, clearing, site rules, and speech.
globalThis.registerTinyMemoMessages = function ({ saveNote, saveErrorMessage, showSaveError, buildNotificationStrings, performCopyAndClear, memoStorage }) {
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "SELECTION_FROM_CONTENT_SCRIPT" && message.text) {
    (async () => {
      const tabId = sender.tab?.id;
      let newCount;
      try { newCount = await saveNote(message.text); } catch (error) {
        const errorMessage = await saveErrorMessage(error);
        sendResponse({ success: false, error: errorMessage });
        if (tabId && !message.inline) await showSaveError(tabId, error);
        return;
      }
      sendResponse({ success: newCount !== null });
      if (newCount !== null && tabId) {
        try {
          const strings = await buildNotificationStrings(newCount);
          await chrome.scripting.executeScript({
            target: { tabId },
            func: showTinyMemoNotification,
            args: [newCount, strings],
          });
        } catch (error) {
          console.error("[Tiny Memo] Error executing notification script via shortcut:", error);
        }
      }
    })();
    return true;
  }
  if (message.type === "COPY_AND_CLEAR_REQUEST") {
    (async () => {
      const result = await performCopyAndClear(message.notes, message.revision);
      sendResponse(result);
    })();
    return true;
  }
  if (message.type === "CHANGE_SITE_CONFIG" && sender.url === chrome.runtime.getURL("popup.html")) {
    memoStorage.changeSiteConfig(message.action, message.config).then(sendResponse, () => sendResponse({ success: false }));
    return true;
  }
  if (message.type === "TTS_REQUEST") {
    (async () => {
      try {
        const audioUrl = await synthesizeSpeech(message.text);
        sendResponse({ success: true, audio_url: audioUrl });
      } catch (error) {
        console.error("[Tiny Memo] TTS processing error:", error);
        sendResponse({ success: false, error: error.message });
      }
    })();
    return true;
  }
  if (message.type === "GET_TTS_VOICES") {
    (async () => {
      try {
        const voices = await getAvailableVoices();
        sendResponse({ success: true, voices });
      } catch (error) {
        console.error("[Tiny Memo] Error fetching TTS voices:", error);
        sendResponse({ success: false, error: error.message });
      }
    })();
    return true;
  }

  return false;
});

};
