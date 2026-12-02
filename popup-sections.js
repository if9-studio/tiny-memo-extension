// Popup sections use the controller's current translator at the point of use.
globalThis.createTinyMemoPopupNotes = function ({ t, showStatus }) {
  const notesDisplay = document.getElementById("notesDisplay");
  const notesCountBadge = document.getElementById("notesCountBadge");
  const copyMarkdownBtn = document.getElementById("copyMarkdownBtn");
  const clearNotesBtn = document.getElementById("clearNotesBtn");
  let cachedNotesCount = 0;
  let copyFeedbackTimeout = null;
  let loadVersion = 0;

  function updateNotesCountBadge() {
    notesCountBadge.textContent = t("popup.notesCount", { count: cachedNotesCount });
  }

  async function loadNotes() {
    const version = ++loadVersion;
    try {
      const data = await chrome.storage.local.get(["memoNotes"]);
      const notes = data.memoNotes || [];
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
      const notes = data.memoNotes || [];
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
      const { memoNotes: notes = [], memoNotesClearRevision: revision = 0 } =
        await chrome.storage.local.get(["memoNotes", "memoNotesClearRevision"]);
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

globalThis.createTinyMemoPopupSites = function ({ t, showStatus, i18n }) {
  const siteConfigList = document.getElementById("siteConfigList");
  const addSiteConfigBtn = document.getElementById("addSiteConfigBtn");
  const getCurrentSiteBtn = document.getElementById("getCurrentSiteBtn");
  const configModal = document.getElementById("configModal");
  const domainInput = document.getElementById("domainInput");
  const selectorInput = document.getElementById("selectorInput");
  const modalStatus = document.getElementById("modalStatus");
  const saveConfigBtn = document.getElementById("saveConfigBtn");
  const cancelConfigBtn = document.getElementById("cancelConfigBtn");
  let cachedSiteConfigs = [];

  function showModalError(message) {
    modalStatus.textContent = message;
    modalStatus.hidden = false;
  }

  function clearModalError() {
    modalStatus.textContent = "";
    modalStatus.hidden = true;
  }

  async function loadSiteConfigs() {
    try {
      const data = await chrome.storage.local.get(["siteConfigs"]);
      cachedSiteConfigs = data.siteConfigs || [];
      renderSiteConfigs(cachedSiteConfigs);
    } catch (error) {
      console.error("[Tiny Memo] Failed to load site configs:", error);
    }
  }

  function renderSiteConfigs(configs) {
    cachedSiteConfigs = configs;
    siteConfigList.innerHTML = "";
    if (!configs || configs.length === 0) {
      const emptyMsg = document.createElement("div");
      emptyMsg.className = "site-config-empty";
      emptyMsg.textContent = t("popup.siteConfigEmpty");
      siteConfigList.appendChild(emptyMsg);
      return;
    }

    configs.forEach((config) => {
      const configItem = document.createElement("div");
      configItem.className = "site-config-item";

      const configText = document.createElement("div");
      configText.className = "site-config-text";
      configText.textContent = `${config.domain} → ${config.selector}`;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-rule-btn";
      deleteBtn.innerHTML = i18n.trash2Svg(13, 1.75);
      deleteBtn.title = t("popup.deleteSiteConfigTitle");
      deleteBtn.setAttribute("aria-label", t("popup.deleteSiteConfigTitle"));

      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        changeSiteConfig("remove", config);
      });

      configItem.appendChild(configText);
      configItem.appendChild(deleteBtn);
      siteConfigList.appendChild(configItem);
    });
  }

  async function changeSiteConfig(action, config) {
    try {
      const result = await chrome.runtime.sendMessage({ type: "CHANGE_SITE_CONFIG", action, config });
      if (result?.duplicate) showModalError(t("siteConfigModal.alreadyExists"));
      return Boolean(result?.success);
    } catch (error) {
      console.error("[Tiny Memo] Failed to change site config:", error);
      return false;
    }
  }

  addSiteConfigBtn.addEventListener("click", () => {
    domainInput.value = "";
    selectorInput.value = "";
    clearModalError();
    configModal.hidden = false;
  });

  getCurrentSiteBtn.addEventListener("click", async () => {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tabs.length > 0 && tabs[0].url) {
        const url = new URL(tabs[0].url);
        domainInput.value = url.hostname;
        selectorInput.value = "";
        clearModalError();
        configModal.hidden = false;
      } else {
        showStatus(t("siteConfigModal.currentSiteError"), "error");
      }
    } catch (error) {
      console.error("[Tiny Memo] Failed to read current site:", error);
      showStatus(t("siteConfigModal.currentSiteError"), "error");
    }
  });

  saveConfigBtn.addEventListener("click", async () => {
    clearModalError();
    const domain = domainInput.value.trim();
    const selector = selectorInput.value.trim();

    if (!domain) {
      showModalError(t("siteConfigModal.domainRequired"));
      return;
    }
    if (!selector) {
      showModalError(t("siteConfigModal.selectorRequired"));
      return;
    }

    const success = await changeSiteConfig("add", { domain, selector });
    if (success) {
      configModal.hidden = true;
    }
  });

  cancelConfigBtn.addEventListener("click", () => {
    configModal.hidden = true;
  });

  configModal.addEventListener("click", (e) => {
    if (e.target === configModal) {
      configModal.hidden = true;
    }
  });

  return { loadSiteConfigs, renderSiteConfigs, relabel: () => renderSiteConfigs(cachedSiteConfigs) };
};
