// inline_button_handler.js - Selection floating actions & optional hover block icons with 10-language i18n
(() => {
  if (globalThis.tinyMemoInlineInstalled) return;
  globalThis.tinyMemoInlineInstalled = true;
  const i18n = globalThis.TinyMemoI18n;
  const catalog = globalThis.__TINY_MEMO_CATALOG__ || {};
  let activeLanguage = i18n ? i18n.resolveBrowserLanguage() : "en";
  let t = i18n ? i18n.createTranslator(activeLanguage, catalog) : (k) => k;

  let autoTtsEnabled = false;
  let hoverButtonsEnabled = false;
  let isAutoTtsPlaying = false;
  let siteConfigs = [];
  const ui = globalThis.createTinyMemoInlineControls({
    t: (...args) => t(...args), handleMemoButtonClick, handleTtsButtonClick,
  });

  async function refreshActiveLanguage() {
    if (!i18n) return;
    activeLanguage = await i18n.getActiveLanguage();
    t = i18n.createTranslator(activeLanguage, catalog);
    ui.applyInlineTranslations();
  }

  chrome.storage.local.get(["autoTtsSetting", "hoverButtonsSetting", "siteConfigs", "appLanguage"], async (result) => {
    autoTtsEnabled = result.autoTtsSetting === true;
    hoverButtonsEnabled = result.hoverButtonsSetting === true;
    siteConfigs = result.siteConfigs || [];
    await refreshActiveLanguage();
  });

  chrome.storage.onChanged.addListener(async (changes, namespace) => {
    if (namespace !== "local") return;

    if (changes.autoTtsSetting) {
      autoTtsEnabled = changes.autoTtsSetting.newValue === true;
    }
    if (changes.hoverButtonsSetting) {
      hoverButtonsEnabled = changes.hoverButtonsSetting.newValue === true;
      if (!hoverButtonsEnabled) {
        ui.hideHoverIcons();
      }
    }
    if (changes.siteConfigs) {
      siteConfigs = changes.siteConfigs.newValue || [];
      ui.hideHoverIcons();
    }
    if (changes.appLanguage) await refreshActiveLanguage();
  });

  function handleMemoButtonClick(event, text, fromSelection) {
    event.stopPropagation();
    event.preventDefault();

    if (text) {
      try {
        if (!globalThis.chrome?.runtime) {
          ui.showTtsErrorNotification(t("inline.runtimeUnavailable"));
          return;
        }

        chrome.runtime.sendMessage({ type: "SELECTION_FROM_CONTENT_SCRIPT", text }, (response) => {
          if (chrome.runtime.lastError || (!response?.success && !response?.error)) {
            ui.showTtsErrorNotification(t("inline.addNoteFailed", { error: chrome.runtime.lastError?.message || response?.error || t("inline.ttsUnknownError") }));
          }
        });
      } catch (error) {
        ui.showTtsErrorNotification(t("inline.addNoteError", { error: error.message }));
      }
    }

    if (fromSelection) {
      ui.hideSelectionButtons();
    } else {
      ui.hideHoverIcons();
    }
  }

  async function handleTtsButtonClick(event, text) {
    event.stopPropagation();
    event.preventDefault();

    if (text) {
      try {
        if (!globalThis.chrome?.runtime) {
          ui.showTtsErrorNotification(t("inline.runtimeUnavailable"));
          return;
        }

        chrome.runtime.sendMessage({ type: "TTS_REQUEST", text }, (response) => {
          if (chrome.runtime.lastError) {
            ui.showTtsErrorNotification(t("inline.ttsRequestFailed", { error: chrome.runtime.lastError.message }));
          } else if (response && response.success && response.audio_url) {
            playTtsAudio(response.audio_url);
          } else {
            ui.showTtsErrorNotification(
              t("inline.ttsGenerateFailed", { error: response?.error || t("inline.ttsUnknownError") })
            );
          }
        });
      } catch (error) {
        ui.showTtsErrorNotification(t("inline.ttsRequestError", { error: error.message }));
      }
    }
  }

  function playTtsAudio(audioUrl) {
    const audio = new Audio(audioUrl);
    audio.play().catch((error) => {
      console.error("[Tiny Memo] Error playing audio:", error);
      ui.showTtsErrorNotification(t("inline.audioPlayFailed"));
    });
  }

  function requestAndPlayTts(text) {
    if (!text || isAutoTtsPlaying) return;
    isAutoTtsPlaying = true;

    try {
      if (!globalThis.chrome?.runtime) {
        isAutoTtsPlaying = false;
        return;
      }

      chrome.runtime.sendMessage({ type: "TTS_REQUEST", text }, (response) => {
        isAutoTtsPlaying = false;
        if (!chrome.runtime.lastError && response && response.success && response.audio_url) {
          playTtsAudio(response.audio_url);
        }
      });
    } catch (_error) {
      isAutoTtsPlaying = false;
    }
  }

  document.addEventListener("mouseup", (event) => {
    if (ui.isOwnControl(event.target)) return;

    const selection = window.getSelection();
    const selectedText = selection?.toString().trim();

    if (selectedText && selection.rangeCount) {
      ui.hideHoverIcons();
      const range = selection.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      ui.showSelectionButtons(rect.right, rect.bottom);
      if (autoTtsEnabled) {
        requestAndPlayTts(selectedText);
      }
    } else {
      ui.hideSelectionButtons();
    }
  });

  document.addEventListener(
    "mousedown",
    (event) => {
      if (ui.isOwnControl(event.target)) return;
      if (ui.selectionVisible()) {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed || !selection.rangeCount || !selection.getRangeAt(0).toString().trim()) {
          ui.hideSelectionButtons();
        }
      }
    },
    true
  );

  let selectionHideTimeout = null;
  document.addEventListener("selectionchange", () => {
    clearTimeout(selectionHideTimeout);
    selectionHideTimeout = setTimeout(() => {
      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || !selection.rangeCount || !selection.getRangeAt(0).toString().trim()) {
        if (!ui.isOwnControl(document.activeElement)) {
          ui.hideSelectionButtons();
        }
      }
    }, 150);
  });

  function matchesConfiguredSelector(element) {
    if (!siteConfigs || siteConfigs.length === 0) {
      return true;
    }

    const currentDomain = window.location.hostname;
    const matchingConfigs = siteConfigs.filter(
      (config) => currentDomain === config.domain || currentDomain.endsWith(`.${config.domain}`) || config.domain === "*"
    );

    if (matchingConfigs.length === 0) {
      return false;
    }

    for (const config of matchingConfigs) {
      try {
        if (config.selector === "*") return true;
        if (element.matches(config.selector)) return true;
        if (element.closest(config.selector)) return true;
      } catch (error) {
        console.error("[Tiny Memo] Invalid CSS selector:", config.selector, error);
      }
    }

    return false;
  }

  const textTags = new Set(["P", "DIV", "LI", "H1", "H2", "H3", "H4", "H5", "H6", "ARTICLE", "SECTION"]);
  const interactiveSelector = "button, input, textarea, select, a[href], label, summary";

  function findHoverableParent(element) {
    if (!(element instanceof Element) || ui.isOwnControl(element) || element.closest(interactiveSelector)) return null;
    for (let current = element; current && current !== document.body; current = current.parentElement) {
      if (!textTags.has(current.tagName) && !(current.tagName === "SPAN" && siteConfigs.length)) continue;
      if (current.isContentEditable || !current.offsetHeight || !current.offsetWidth) continue;
      if (!current.innerText?.trim() || current.innerText.trim().length <= 10) continue;
      if (window.getComputedStyle(current).visibility !== "visible") continue;
      if (matchesConfiguredSelector(current)) return current;
    }
    return null;
  }

  document.addEventListener("mouseover", (event) => {
    if (!hoverButtonsEnabled) return;
    if (ui.isOwnControl(event.target)) {
      ui.keepHoverVisible();
      return;
    }
    const target = findHoverableParent(event.target);
    if (target) ui.showHoverIcons(target);
  });

  document.addEventListener("mouseout", (event) => {
    if (!hoverButtonsEnabled || ui.isOwnControl(event.relatedTarget)) return;
    const current = ui.hoverElement();
    if (current && !current.contains(event.relatedTarget) && !findHoverableParent(event.relatedTarget)) {
      ui.scheduleHideHoverIcons();
    }
  });
})();
