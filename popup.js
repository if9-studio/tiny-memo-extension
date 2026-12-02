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
  let cachedVoices = null;
  let cachedSelectedVoice = "zh-CN-XiaoxiaoNeural";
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

    if (cachedVoices) {
      populateVoiceSelect(cachedVoices, cachedSelectedVoice);
    }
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

  async function loadMergeSetting() {
    try {
      const data = await chrome.storage.local.get(["mergeMultilineSetting"]);
      mergeMultilineCheckbox.checked = data.mergeMultilineSetting === undefined ? true : data.mergeMultilineSetting;
    } catch (error) {
      console.error("[Tiny Memo] Failed to load merge setting:", error);
      mergeMultilineCheckbox.checked = true;
    }
  }

  mergeMultilineCheckbox.addEventListener("change", async () => {
    try {
      await chrome.storage.local.set({ mergeMultilineSetting: mergeMultilineCheckbox.checked });
    } catch (error) {
      console.error("[Tiny Memo] Failed to save merge setting:", error);
    }
  });

  async function loadAutoTtsSetting() {
    try {
      const data = await chrome.storage.local.get(["autoTtsSetting"]);
      autoTtsCheckbox.checked = data.autoTtsSetting === true;
    } catch (error) {
      console.error("[Tiny Memo] Failed to load auto-TTS setting:", error);
      autoTtsCheckbox.checked = false;
    }
  }

  autoTtsCheckbox.addEventListener("change", async () => {
    try {
      await chrome.storage.local.set({ autoTtsSetting: autoTtsCheckbox.checked });
    } catch (error) {
      console.error("[Tiny Memo] Failed to save auto-TTS setting:", error);
    }
  });

  async function loadHoverButtonsSetting() {
    try {
      const data = await chrome.storage.local.get(["hoverButtonsSetting"]);
      hoverButtonsCheckbox.checked = data.hoverButtonsSetting === true;
    } catch (error) {
      console.error("[Tiny Memo] Failed to load hover buttons setting:", error);
      hoverButtonsCheckbox.checked = false;
    }
  }

  hoverButtonsCheckbox.addEventListener("change", async () => {
    try {
      await chrome.storage.local.set({ hoverButtonsSetting: hoverButtonsCheckbox.checked });
    } catch (error) {
      console.error("[Tiny Memo] Failed to save hover buttons setting:", error);
    }
  });

  function getTtsLangDisplayName(langCode) {
    const key = `ttsLang.${langCode}`;
    const label = t(key);
    return label === key ? langCode : label;
  }

  function populateVoiceSelect(voices, currentVoice) {
    cachedVoices = voices;
    ttsVoiceSelect.innerHTML = "";

    const commonLanguages = ["zh", "en", "ja"];

    if (!voices || (typeof voices === "object" && !Array.isArray(voices) && Object.keys(voices).length === 0)) {
      const option = document.createElement("option");
      option.value = currentVoice;
      option.textContent = t("popup.ttsUnavailable");
      ttsVoiceSelect.appendChild(option);
      return;
    }

    if (!voices.zh && Array.isArray(voices)) {
      voices.forEach((voice) => {
        const option = document.createElement("option");
        option.value = voice.name || voice;
        option.textContent = voice.displayName || voice.name || voice;
        if (option.value === currentVoice) option.selected = true;
        ttsVoiceSelect.appendChild(option);
      });
      return;
    }

    const appendGroup = (lang) => {
      if (!voices[lang] || voices[lang].length === 0) return;
      const optgroup = document.createElement("optgroup");
      optgroup.label = getTtsLangDisplayName(lang);
      voices[lang].forEach((voice) => {
        const option = document.createElement("option");
        option.value = voice.name;
        option.textContent = voice.displayName || voice.name;
        if (voice.name === currentVoice) option.selected = true;
        optgroup.appendChild(option);
      });
      ttsVoiceSelect.appendChild(optgroup);
    };

    commonLanguages.forEach(appendGroup);
    Object.keys(voices).forEach((lang) => {
      if (!commonLanguages.includes(lang)) appendGroup(lang);
    });
  }

  async function loadTtsVoices() {
    try {
      const settings = await chrome.storage.local.get(["ttsVoice"]);
      cachedSelectedVoice = settings.ttsVoice || "zh-CN-XiaoxiaoNeural";

      chrome.runtime.sendMessage({ type: "GET_TTS_VOICES" }, (response) => {
        if (chrome.runtime.lastError) {
          console.error("[Tiny Memo] Failed to fetch TTS voices:", chrome.runtime.lastError);
          populateVoiceSelect({}, cachedSelectedVoice);
          return;
        }
        if (response && response.success && response.voices) {
          populateVoiceSelect(response.voices, cachedSelectedVoice);
        } else {
          populateVoiceSelect({}, cachedSelectedVoice);
        }
      });
    } catch (error) {
      console.error("[Tiny Memo] Failed to load TTS voices:", error);
    }
  }

  ttsVoiceSelect.addEventListener("change", async () => {
    const selectedVoice = ttsVoiceSelect.value;
    if (selectedVoice) {
      cachedSelectedVoice = selectedVoice;
      try {
        await chrome.storage.local.set({ ttsVoice: selectedVoice });
      } catch (error) {
        console.error("[Tiny Memo] Failed to save TTS voice:", error);
      }
    }
  });

  await initLanguage();
  await Promise.all([
    notes.loadNotes(),
    loadMergeSetting(),
    loadAutoTtsSetting(),
    loadHoverButtonsSetting(),
    sites.loadSiteConfigs(),
  ]);
  loadTtsVoices();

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
      loadMergeSetting();
    }
    if (changes.ttsVoice) {
      cachedSelectedVoice = changes.ttsVoice.newValue;
      if (ttsVoiceSelect.value !== cachedSelectedVoice) {
        const matching = Array.from(ttsVoiceSelect.options).find((opt) => opt.value === cachedSelectedVoice);
        if (matching) matching.selected = true;
      }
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
