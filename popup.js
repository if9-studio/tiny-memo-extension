// popup.js - Tiny Memo extension popup UI controller with 10-language runtime i18n
document.addEventListener("DOMContentLoaded", async () => {
  const i18n = globalThis.TinyMemoI18n;
  const catalog = globalThis.__TINY_MEMO_CATALOG__ || {};

  const languageMenu = document.getElementById("languageMenu");
  const languageMenuTrigger = document.getElementById("languageMenuTrigger");
  const languageMenuList = document.getElementById("languageMenuList");
  const optLangSystem = document.getElementById("optLangSystem");
  const appBrandName = document.getElementById("appBrandName");
  const notesHeading = document.getElementById("notesHeading");
  const notesDisplay = document.getElementById("notesDisplay");
  const copyMarkdownBtn = document.getElementById("copyMarkdownBtn");
  const clearNotesBtn = document.getElementById("clearNotesBtn");
  const mergeMultilineCheckbox = document.getElementById("mergeMultilineCheckbox");
  const mergeMultilineLabel = document.getElementById("mergeMultilineLabel");
  const settingsHeading = document.getElementById("settingsHeading");
  const ttsVoiceLabel = document.getElementById("ttsVoiceLabel");
  const ttsVoiceSelect = document.getElementById("ttsVoiceSelect");
  const autoTtsCheckbox = document.getElementById("autoTtsCheckbox");
  const autoTtsLabel = document.getElementById("autoTtsLabel");
  const hoverButtonsCheckbox = document.getElementById("hoverButtonsCheckbox");
  const hoverButtonsLabel = document.getElementById("hoverButtonsLabel");
  const siteConfigHeading = document.getElementById("siteConfigHeading");
  const addSiteConfigBtn = document.getElementById("addSiteConfigBtn");
  const getCurrentSiteBtn = document.getElementById("getCurrentSiteBtn");
  const statusBanner = document.getElementById("statusBanner");
  const madeByIf9 = document.getElementById("madeByIf9");
  const websiteLink = document.getElementById("websiteLink");
  const websiteLinkLabel = document.getElementById("websiteLinkLabel");

  const modalTitle = document.getElementById("modalTitle");
  const domainInputLabel = document.getElementById("domainInputLabel");
  const domainInput = document.getElementById("domainInput");
  const selectorInputLabel = document.getElementById("selectorInputLabel");
  const selectorInput = document.getElementById("selectorInput");
  const saveConfigBtn = document.getElementById("saveConfigBtn");
  const cancelConfigBtn = document.getElementById("cancelConfigBtn");

  let activeLanguage = "en";
  let t = i18n.createTranslator(activeLanguage, catalog);
  let statusBannerTimeout = null;

  function showStatus(message, kind = "info") {
    clearTimeout(statusBannerTimeout);
    statusBanner.textContent = message;
    statusBanner.dataset.kind = kind;
    statusBanner.hidden = false;
    statusBannerTimeout = setTimeout(() => {
      statusBanner.hidden = true;
    }, 3000);
  }

  const settings = globalThis.createTinyMemoPopupSettings({ t: (...args) => t(...args), mergeMultilineCheckbox, autoTtsCheckbox, hoverButtonsCheckbox, ttsVoiceSelect });
  const notes = globalThis.createTinyMemoPopupNotes({ t: (...args) => t(...args), showStatus });
  const sites = globalThis.createTinyMemoPopupSites({ t: (...args) => t(...args), showStatus, i18n });

  function applyTranslations() {
    t = i18n.createTranslator(activeLanguage, catalog);
    document.documentElement.lang = activeLanguage;
    document.title = t("popup.title");

    appBrandName.textContent = t("common.appName");
    const langAria = t("common.languageAria");
    languageMenuTrigger.setAttribute("aria-label", langAria);
    languageMenuTrigger.setAttribute("title", langAria);
    languageMenuList.setAttribute("aria-label", langAria);
    const sysLabel = optLangSystem.querySelector(".lang-option-label");
    if (sysLabel) sysLabel.textContent = t("common.languageSystem");

    notesHeading.textContent = t("popup.notesHeading");
    notesDisplay.placeholder = t("popup.notesPlaceholder");
    notes.updateNotesCountBadge();

    settingsHeading.textContent = t("popup.settingsHeading");
    mergeMultilineLabel.textContent = t("popup.mergeMultiline");
    ttsVoiceLabel.textContent = t("popup.ttsVoiceLabel");
    autoTtsLabel.textContent = t("popup.autoTtsLabel");
    hoverButtonsLabel.textContent = t("popup.hoverButtonsLabel");

    siteConfigHeading.textContent = t("popup.siteConfigHeading");
    addSiteConfigBtn.textContent = t("popup.addSiteConfig");
    getCurrentSiteBtn.textContent = t("popup.getCurrentSite");

    copyMarkdownBtn.textContent = t("popup.copyMarkdown");
    clearNotesBtn.textContent = t("popup.copyAndClear");

    madeByIf9.innerHTML = i18n.renderBrandTextHtml(t("common.madeByIf9"));
    websiteLinkLabel.textContent = t("popup.websiteLink");
    websiteLink.title = t("popup.openWebsiteTitle");
    websiteLink.href = i18n.getWebsiteUrl(activeLanguage);

    modalTitle.textContent = t("siteConfigModal.title");
    domainInputLabel.textContent = t("siteConfigModal.domainLabel");
    domainInput.placeholder = t("siteConfigModal.domainPlaceholder");
    selectorInputLabel.textContent = t("siteConfigModal.selectorLabel");
    selectorInput.placeholder = t("siteConfigModal.selectorPlaceholder");
    cancelConfigBtn.textContent = t("common.cancel");
    saveConfigBtn.textContent = t("common.save");

    settings.refreshVoices();
    sites.relabel();
  }

  function syncLanguageMenuChecked(pref) {
    languageMenuList.querySelectorAll("[data-lang-value]").forEach((btn) => {
      const selected = btn.getAttribute("data-lang-value") === pref;
      btn.setAttribute("aria-checked", String(selected));
    });
  }

  async function initLanguage() {
    try {
      const stored = await chrome.storage.local.get(["appLanguage"]);
      const pref = i18n.normalizeLanguagePreference(stored?.appLanguage) || "system";
      syncLanguageMenuChecked(pref);
      activeLanguage = await i18n.getActiveLanguage();
    } catch (error) {
      console.error("[Tiny Memo] Failed to load language preference:", error);
      syncLanguageMenuChecked("system");
      activeLanguage = i18n.resolveBrowserLanguage();
    }
    applyTranslations();
  }

  languageMenuList.querySelectorAll("[data-lang-value]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const selected = i18n.normalizeLanguagePreference(btn.getAttribute("data-lang-value")) || "system";
      languageMenu.removeAttribute("open");
      try {
        await chrome.storage.local.set({ appLanguage: selected });
        syncLanguageMenuChecked(selected);
        activeLanguage = await i18n.getActiveLanguage();
        applyTranslations();
      } catch (error) {
        console.error("[Tiny Memo] Failed to save language preference:", error);
      }
    });
  });

  document.addEventListener("click", (event) => {
    if (languageMenu.hasAttribute("open") && !languageMenu.contains(event.target)) {
      languageMenu.removeAttribute("open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && languageMenu.hasAttribute("open")) {
      languageMenu.removeAttribute("open");
      languageMenuTrigger.focus();
    }
  });

  await initLanguage();
  await Promise.all([
    notes.loadNotes(),
    settings.loadMergeSetting(),
    settings.loadAutoTtsSetting(),
    settings.loadHoverButtonsSetting(),
    sites.loadSiteConfigs(),
  ]);
  settings.loadTtsVoices();

  chrome.storage.onChanged.addListener(async (changes, namespace) => {
    if (namespace !== "local") return;
    if (changes.appLanguage) {
      const pref = i18n.normalizeLanguagePreference(changes.appLanguage.newValue) || "system";
      syncLanguageMenuChecked(pref);
      activeLanguage = await i18n.getActiveLanguage();
      applyTranslations();
    }
    if (changes.memoNotes) {
      notes.loadNotes();
    }
    if (changes.mergeMultilineSetting) {
      settings.loadMergeSetting();
    }
    if (changes.ttsVoice) {
      settings.updateVoice(changes.ttsVoice.newValue);
    }
    if (changes.autoTtsSetting) {
      autoTtsCheckbox.checked = changes.autoTtsSetting.newValue === true;
    }
    if (changes.hoverButtonsSetting) {
      hoverButtonsCheckbox.checked = changes.hoverButtonsSetting.newValue === true;
    }
    if (changes.siteConfigs) {
      sites.renderSiteConfigs(changes.siteConfigs.newValue || []);
    }
  });
});
