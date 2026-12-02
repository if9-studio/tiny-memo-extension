// Site rule management for the popup.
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
  let loadVersion = 0;

  function showModalError(message) {
    modalStatus.textContent = message;
    modalStatus.hidden = false;
  }

  function clearModalError() {
    modalStatus.textContent = "";
    modalStatus.hidden = true;
  }

  async function loadSiteConfigs() {
    const version = ++loadVersion;
    try {
      const data = await chrome.storage.local.get(["siteConfigs"]);
      if (version === loadVersion) renderSiteConfigs(data.siteConfigs || []);
    } catch (error) {
      console.error("[Tiny Memo] Failed to load site configs:", error);
    }
  }

  function renderSiteConfigs(configs) {
    loadVersion++;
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
