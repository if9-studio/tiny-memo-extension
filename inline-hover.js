// Match page elements against the user’s configured hover rules.
globalThis.createTinyMemoHoverMatcher = function (ui, getSiteConfigs) {
  function matchesConfiguredSelector(element) {
    if (!getSiteConfigs() || getSiteConfigs().length === 0) {
      return true;
    }

    const currentDomain = window.location.hostname;
    const matchingConfigs = getSiteConfigs().filter(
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
      if (!textTags.has(current.tagName) && !(current.tagName === "SPAN" && getSiteConfigs().length)) continue;
      if (current.isContentEditable || !current.offsetHeight || !current.offsetWidth) continue;
      if (!current.innerText?.trim() || current.innerText.trim().length <= 10) continue;
      if (window.getComputedStyle(current).visibility !== "visible") continue;
      if (matchesConfiguredSelector(current)) return current;
    }
    return null;
  }

  return findHoverableParent;
};
