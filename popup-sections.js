// Popup sections use the controller's current translator at the point of use.
globalThis.createTinyMemoPopupNotes = function ({ t, showStatus }) {
  const notesDisplay = document.getElementById("notesDisplay");
  const notesCountBadge = document.getElementById("notesCountBadge");
  const copyMarkdownBtn = document.getElementById("copyMarkdownBtn");
  const clearNotesBtn = document.getElementById("clearNotesBtn");
  let cachedNotesCount = 0;
  let copyFeedbackTimeout = null;
  let loadVersion = 0;

  function readNotes(value) {
    if (value === undefined) return [];
    if (!Array.isArray(value) || !value.every(note => typeof note === "string")) {
      throw new TypeError("Invalid memoNotes in storage");
    }
    return value;
  }

  function updateNotesCountBadge() {
    notesCountBadge.textContent = t("popup.notesCount", { count: cachedNotesCount });
  }

  async function loadNotes() {
    const version = ++loadVersion;
    try {
      const data = await chrome.storage.local.get(["memoNotes"]);
      const notes = readNotes(data.memoNotes);
      if (version !== loadVersion) return;
      cachedNotesCount = notes.length;
      notesDisplay.value = notes.join("\n");
      updateNotesCountBadge();
    } catch (error) {
      if (version !== loadVersion) return;
      console.error("[Tiny Memo] Failed to load notes:", error);
      cachedNotesCount = 0;
      notesDisplay.value = "";
      updateNotesCountBadge();
      showStatus(t("popup.loadNotesError"), "error");
    }
  }

  copyMarkdownBtn.addEventListener("click", async () => {
    try {
      const data = await chrome.storage.local.get(["memoNotes"]);
      const notes = readNotes(data.memoNotes);
      if (notes.length === 0) {
        showStatus(t("popup.noNotesToCopy"), "error");
        return;
      }
      const markdownNotes = notes.map((note) => `- ${note}`).join("\n");
      await navigator.clipboard.writeText(markdownNotes);
      clearTimeout(copyFeedbackTimeout);
      copyMarkdownBtn.textContent = t("popup.copiedMarkdown");
      copyFeedbackTimeout = setTimeout(() => {
        copyMarkdownBtn.textContent = t("popup.copyMarkdown");
      }, 2000);
    } catch (error) {
      console.error("[Tiny Memo] Failed to copy notes:", error);
      showStatus(t("popup.copyFailed"), "error");
    }
  });

  clearNotesBtn.addEventListener("click", async () => {
    try {
      const { memoNotes, memoNotesClearRevision: revision = 0 } =
        await chrome.storage.local.get(["memoNotes", "memoNotesClearRevision"]);
      const notes = readNotes(memoNotes);
      if (!notes.length) {
        showStatus(t("popup.noNotesToOperate"), "error");
        return;
      }
      const notesToCopy = notes.map((note) => `- ${note}`).join("\n");
      await navigator.clipboard.writeText(notesToCopy);

      const response = await chrome.runtime.sendMessage({ type: "COPY_AND_CLEAR_REQUEST", notes, revision });
      if (response && response.success) {
        await loadNotes();
        showStatus(t("popup.clearSuccess"), "success");
      } else {
        showStatus(response?.message || t("popup.clearError"), "error");
      }
    } catch (error) {
      console.error("[Tiny Memo] Error during copy & clear:", error);
      if (error?.message?.includes("clipboard.writeText")) {
        showStatus(t("popup.copyClipboardError"), "error");
      } else {
        showStatus(t("popup.actionError"), "error");
      }
    }
  });

  return { loadNotes, updateNotesCountBadge };
};
