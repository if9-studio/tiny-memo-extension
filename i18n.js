// Tiny Memo Chrome MV3 Extension 10-language runtime i18n, canonical v2 SVG icons, and if9 wordmark.
(function (globalScope) {
  const EXT_LANGUAGES = ["en", "de", "es", "fr", "pt-BR", "ru", "ja", "ko", "zh-CN", "zh-TW"];
  const EXT_DEFAULT_LANGUAGE = "en";
  const PLURAL_ONE_LANGUAGES = new Set(["en", "de", "fr", "es", "pt-BR", "ru"]);

  const EXT_LANGUAGE_LABELS = {
    en: "English",
    de: "Deutsch",
    es: "Español",
    fr: "Français",
    "pt-BR": "Português",
    ru: "Русский",
    ja: "日本語",
    ko: "한국어",
    "zh-CN": "简体中文",
    "zh-TW": "繁體中文",
  };

  function normalizeLocale(raw) {
    if (typeof raw !== "string") return null;
    const clean = raw.trim().replace(/_/g, "-").toLowerCase();
    if (!clean) return null;
    const parts = clean.split("-").filter(Boolean);
    if (!parts.length) return null;
    const primary = parts[0];
    if (primary === "zh") {
      return parts.some((p) => p === "tw" || p === "hk" || p === "mo" || p === "hant") ? "zh-TW" : "zh-CN";
    }
    if (primary === "pt") return "pt-BR";
    if (primary === "ru") return "ru";
    if (EXT_LANGUAGES.includes(primary)) return primary;
    return null;
  }

  function normalizeLanguagePreference(raw) {
    if (typeof raw !== "string") return null;
    const clean = raw.trim().toLowerCase();
    if (clean === "system" || clean === "auto") return "system";
    return normalizeLocale(raw);
  }

  function resolveBrowserLanguage(candidates) {
    let list = candidates;
    if (!Array.isArray(list)) {
      const collected = [];
      try {
        if (typeof chrome !== "undefined" && chrome && chrome.i18n && typeof chrome.i18n.getUILanguage === "function") {
          collected.push(chrome.i18n.getUILanguage());
        }
      } catch (_err) {
        // Ignore unavailable chrome.i18n in non-extension test environments
      }
      if (typeof navigator !== "undefined") {
        if (Array.isArray(navigator.languages)) collected.push(...navigator.languages);
        if (navigator.language) collected.push(navigator.language);
      }
      list = collected;
    }

    for (const raw of list) {
      const matched = normalizeLocale(raw);
      if (matched) return matched;
    }
    return EXT_DEFAULT_LANGUAGE;
  }

  function formatMessage(template, params) {
    if (!params) return String(template);
    return String(template).replace(/\{([a-zA-Z0-9_]+)\}/g, function (full, key) {
      if (!Object.prototype.hasOwnProperty.call(params, key)) return full;
      const val = params[key];
      return val === undefined || val === null ? "" : String(val);
    });
  }

  function getNestedValue(obj, dottedKey) {
    if (!obj || typeof obj !== "object") return undefined;
    if (Object.prototype.hasOwnProperty.call(obj, dottedKey)) return obj[dottedKey];
    const parts = String(dottedKey).split(".");
    let cur = obj;
    for (let i = 0; i < parts.length; i += 1) {
      if (!cur || typeof cur !== "object" || !Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        return undefined;
      }
      cur = cur[parts[i]];
    }
    return typeof cur === "string" ? cur : undefined;
  }

  function lookupMessage(catalog, language, key, params) {
    const lang = normalizeLocale(language) || EXT_DEFAULT_LANGUAGE;
    const dict = (catalog && catalog[lang]) || (catalog && catalog[EXT_DEFAULT_LANGUAGE]) || {};
    const fallback = (catalog && catalog[EXT_DEFAULT_LANGUAGE]) || {};
    const trySingular = Boolean(params && Number(params.count) === 1 && PLURAL_ONE_LANGUAGES.has(lang));
    const singularKey = `${key}One`;

    let raw;
    if (trySingular) {
      raw = getNestedValue(dict, singularKey);
    }
    if (raw === undefined) {
      raw = getNestedValue(dict, key);
    }
    if (raw === undefined && trySingular) {
      raw = getNestedValue(fallback, singularKey);
    }
    if (raw === undefined) {
      raw = getNestedValue(fallback, key);
    }
    if (raw === undefined) return key;
    return formatMessage(raw, params);
  }

  function readQueryOverride() {
    try {
      if (typeof location !== "undefined" && location && typeof location.search === "string") {
        const params = new URLSearchParams(location.search);
        const qLang = params.get("lang");
        if (qLang) {
          const normalized = normalizeLocale(qLang);
          if (normalized) return normalized;
        }
      }
    } catch (_err) {
      // Ignore query parsing errors
    }
    return null;
  }

  async function getActiveLanguage(options) {
    const opts = options || {};
    const explicitOverride = normalizeLocale(opts.override || globalScope.__TINY_MEMO_LANGUAGE__);
    if (explicitOverride) return explicitOverride;

    const queryOverride = readQueryOverride();
    if (queryOverride) return queryOverride;

    try {
      if (typeof chrome !== "undefined" && chrome && chrome.storage && chrome.storage.local) {
        const stored = await chrome.storage.local.get(["appLanguage"]);
        const pref = normalizeLanguagePreference(stored && stored.appLanguage);
        if (pref && pref !== "system") return pref;
      }
    } catch (_err) {
      // Fall back to browser locale when storage is unavailable
    }

    return resolveBrowserLanguage(opts.candidates);
  }

  function createTranslator(language, catalog) {
    const activeCatalog = catalog || globalScope.__TINY_MEMO_CATALOG__ || {};
    const activeLang = normalizeLocale(language) || EXT_DEFAULT_LANGUAGE;
    return function t(key, params) {
      return lookupMessage(activeCatalog, activeLang, key, params);
    };
  }

  const { globeSvg, settingsSvg, hashSvg, pencilSvg, trash2Svg, arrowUpRightSvg, if9WordSvg, renderBrandTextHtml, getWebsiteUrl } =
    globalScope.createTinyMemoVisuals(normalizeLocale, EXT_DEFAULT_LANGUAGE);

  globalScope.TinyMemoI18n = {
    EXT_LANGUAGES,
    EXT_DEFAULT_LANGUAGE,
    EXT_LANGUAGE_LABELS,
    PLURAL_ONE_LANGUAGES,
    normalizeLocale,
    normalizeLanguagePreference,
    resolveBrowserLanguage,
    formatMessage,
    lookupMessage,
    getActiveLanguage,
    createTranslator,
    globeSvg,
    settingsSvg,
    hashSvg,
    pencilSvg,
    trash2Svg,
    arrowUpRightSvg,
    if9WordSvg,
    renderBrandTextHtml,
    getWebsiteUrl,
  };
})(typeof globalThis !== "undefined" ? globalThis : self);
