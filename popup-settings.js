globalThis.createTinyMemoPopupSettings = function ({ t, mergeMultilineCheckbox, autoTtsCheckbox, hoverButtonsCheckbox, ttsVoiceSelect }) {
  let cachedVoices = null;
  let cachedSelectedVoice = "zh-CN-XiaoxiaoNeural";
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

  function updateVoice(value) {
    cachedSelectedVoice = value;
    if (ttsVoiceSelect.value !== value) {
      const matching = Array.from(ttsVoiceSelect.options).find((opt) => opt.value === value);
      if (matching) matching.selected = true;
    }
  }
  return { loadMergeSetting, loadAutoTtsSetting, loadHoverButtonsSetting, loadTtsVoices, populateVoiceSelect, updateVoice, refreshVoices: () => { if (cachedVoices) populateVoiceSelect(cachedVoices, cachedSelectedVoice); } };
};
