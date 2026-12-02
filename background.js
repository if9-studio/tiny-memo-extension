// background.js - Tiny Memo MV3 service worker with 10-language single-source i18n
importScripts(
  "i18n-catalog.js",
  "catalog/de.js",
  "catalog/es.js",
  "catalog/fr.js",
  "catalog/pt-BR.js",
  "catalog/ru.js",
  "catalog/ja.js",
  "catalog/ko.js",
  "catalog/zh-CN.js",
  "catalog/zh-TW.js",
  "i18n-visuals.js",
  "i18n.js",
);
importScripts("memo-storage.js", "background-notification.js", "background-tts.js", "background-messages.js");
const memoStorage = createTinyMemoStorage(chrome.storage.local);
const CONTEXT_MENU_ID = "addSelectionToMemo";
async function getTranslator() {
  const i18n = globalThis.TinyMemoI18n;
  const catalog = globalThis.__TINY_MEMO_CATALOG__ || {};
  const lang = await i18n.getActiveLanguage();
  return i18n.createTranslator(lang, catalog);
}
async function syncContextMenuTitle() {
  try {
    const t = await getTranslator();
    const title = t("contextMenu.addSelection");
    chrome.contextMenus.update(CONTEXT_MENU_ID, { title }, () => {
      if (chrome.runtime.lastError) {
        chrome.contextMenus.create({
          id: CONTEXT_MENU_ID,
          title,
          contexts: ["selection"],
        });
      }
    });
  } catch (error) {
    console.error("[Tiny Memo] Failed to sync context menu title:", error);
  }
}

async function saveNote(text) {
  let noteToSave = text;

  try {
    const settings = await chrome.storage.local.get(["mergeMultilineSetting"]);
    const shouldMerge = settings.mergeMultilineSetting === undefined ? true : settings.mergeMultilineSetting;
    if (shouldMerge && noteToSave && noteToSave.includes("\n")) {
      noteToSave = noteToSave.replace(/\n+/g, " ").trim();
    }
  } catch (error) {
    console.error("[Tiny Memo] Error reading mergeMultilineSetting, defaulting to merge:", error);
    if (noteToSave && noteToSave.includes("\n")) {
      noteToSave = noteToSave.replace(/\n+/g, " ").trim();
    }
  }

  if (!noteToSave) return null;

  try {
    return await memoStorage.appendNote(noteToSave);
  } catch (error) {
    console.error("[Tiny Memo] Error saving note:", error);
    throw error;
  }
}

async function saveErrorMessage(error) {
  const t = await getTranslator();
  return t(/quota|QUOTA_BYTES/i.test(error?.message || "") ? "background.storageFull" : "background.saveNoteError");
}

async function showSaveError(tabId, error) {
  if (!tabId) return;
  try {
    const message = await saveErrorMessage(error);
    await chrome.scripting.executeScript({ target: { tabId }, func: showTinyMemoSaveError, args: [message] });
  } catch (notificationError) {
    console.error("[Tiny Memo] Could not show save error:", notificationError);
  }
}

async function performCopyAndClear(copied, revision) {
  const t = await getTranslator();
  try {
    if (await memoStorage.clearCopiedNotes(copied, revision)) {
      return { success: true, message: t("background.notesCleared") };
    }
    return { success: false, message: t("background.noNotesToClear") };
  } catch (error) {
    console.error("[Tiny Memo] Error during copy & clear in background:", error);
    return { success: false, message: t("background.clearNotesError") };
  }
}

async function buildNotificationStrings(noteCount) {
  const t = await getTranslator();
  return {
    noteAdded: t("notification.noteAdded", { count: noteCount }),
    copyAndClear: t("notification.copyAndClear"),
    fetchNotesError: t("notification.fetchNotesError"),
    copyFailed: t("notification.copyFailed"),
    noNotesToCopy: t("notification.noNotesToCopy"),
    clearSuccess: t("notification.clearSuccess"),
    clearFailedComm: t("notification.clearFailedComm"),
    clearFailed: t("notification.clearFailed"),
    buttonActionError: t("notification.buttonActionError"),
  };
}

chrome.runtime.onInstalled.addListener(async () => {
  const t = await getTranslator();
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: CONTEXT_MENU_ID,
      title: t("contextMenu.addSelection"),
      contexts: ["selection"],
    });
  });
});

chrome.runtime.onStartup.addListener(() => {
  syncContextMenuTitle();
});

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === "local" && changes.appLanguage) {
    syncContextMenuTitle();
  }
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === CONTEXT_MENU_ID && info.selectionText) {
    const selectedText = info.selectionText.trim();
    const tabId = tab?.id;
    let newCount;
    try { newCount = await saveNote(selectedText); } catch (error) {
      await showSaveError(tabId, error);
      return;
    }
    if (newCount !== null && tabId) {
      try {
        const strings = await buildNotificationStrings(newCount);
        await chrome.scripting.executeScript({
          target: { tabId },
          func: showTinyMemoNotification,
          args: [newCount, strings],
        });
      } catch (error) {
        console.error("[Tiny Memo] Error executing notification script via context menu:", error);
      }
    }
  }
});

chrome.commands.onCommand.addListener(async (command, tab) => {
  if (command === "add-selection-shortcut" && tab && tab.id) {
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content_script.js"],
      });
    } catch (error) {
      console.error("[Tiny Memo] Error executing content_script.js:", error);
    }
  }
});

registerTinyMemoMessages({ saveNote, saveErrorMessage, showSaveError, buildNotificationStrings, performCopyAndClear, memoStorage });

console.log("[Tiny Memo] background.js loaded.");
