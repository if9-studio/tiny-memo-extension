// Tiny Memo website client script: theme toggle, mobile menu, prelaunch release-status & waitlist.
(() => {
  const root = document.documentElement;

  const TEXT = globalThis.TinyMemoSiteText;

  const RELEASE_STATUS_API = "https://if9.cool/api/public/release-status?app=tiny-memo&platform=extension";
  const WAITLIST_API = "https://if9.cool/api/public/waitlist";
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const pageLang = () => (Object.hasOwn(TEXT, root.lang) ? root.lang : "en");
  const strings = () => TEXT[pageLang()];

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
  };

  const applyTheme = (mode) => {
    root.setAttribute("data-theme", mode);
    const label = strings().theme[mode];
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  };
  let themeMode = store.get("tiny-memo-site-theme") === "light" ? "light" : "dark";
  applyTheme(themeMode);

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-theme-toggle]")) return;
    themeMode = themeMode === "dark" ? "light" : "dark";
    store.set("tiny-memo-site-theme", themeMode);
    applyTheme(themeMode);
  });

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-menu-toggle]");
    const header = document.querySelector(".site-header");
    if (header) {
      if (toggle) {
        const open = !header.hasAttribute("data-open");
        header.toggleAttribute("data-open", open);
        toggle.setAttribute("aria-expanded", String(open));
      } else if (event.target.closest(".nav a")) {
        header.removeAttribute("data-open");
      }
    }
    const activeLangMenu = event.target.closest("[data-lang-menu]");
    document.querySelectorAll("[data-lang-menu][open]").forEach((menu) => {
      if (menu !== activeLangMenu) menu.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.querySelectorAll("[data-lang-menu][open]").forEach((menu) => menu.removeAttribute("open"));
    }
  });

  const syncLiveDownloadLinks = (statusData) => {
    if (typeof statusData?.downloadUrl === "string" && statusData.downloadUrl.startsWith("https://")) {
      document.querySelectorAll("[data-release-download]").forEach((a) => a.setAttribute("href", statusData.downloadUrl));
    }
  };

  if ("fetch" in window) {
    fetch(RELEASE_STATUS_API, { credentials: "omit", signal: AbortSignal.timeout(5000) })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || typeof data.live !== "boolean") return;
        const nextState = data.live ? "live" : "waitlist";
        root.setAttribute("data-release-state", nextState);
        document.querySelectorAll("[data-prelaunch-root]").forEach((el) => {
          el.setAttribute("data-release-state", nextState);
        });
        if (nextState === "live") syncLiveDownloadLinks(data);
      })
      .catch(() => { /* keep build-time state */ });
  }

  document.addEventListener("submit", async (event) => {
    const form = event.target.closest("[data-waitlist-form]");
    if (!form) return;
    event.preventDefault();
    const T = strings().waitlist;
    const input = form.querySelector("input[type='email']");
    const btn = form.querySelector("button[type='submit']");
    const msg = form.parentElement?.querySelector("[data-waitlist-msg]");
    if (!input || !btn || btn.disabled || !msg) return;

    const email = input.value.trim();
    if (!EMAIL_RE.test(email)) {
      msg.setAttribute("data-kind", "err");
      msg.textContent = T.invalid;
      input.focus();
      return;
    }

    const prelaunchRoot = form.closest("[data-prelaunch-root]");
    const app = prelaunchRoot?.dataset.app || "tiny-memo";
    const platform = prelaunchRoot?.dataset.platform || "extension";

    const defaultLabel = btn.getAttribute("data-label") || btn.textContent;
    btn.disabled = true;
    btn.textContent = T.sending;
    msg.removeAttribute("data-kind");
    msg.textContent = "";

    try {
      const res = await fetch(WAITLIST_API, {
        signal: AbortSignal.timeout(15000),
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        body: JSON.stringify({ app, platform, email, locale: pageLang() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      msg.setAttribute("data-kind", "ok");
      msg.textContent = T.ok;
      input.value = "";
      btn.textContent = defaultLabel;
    } catch {
      msg.setAttribute("data-kind", "err");
      msg.textContent = T.error;
      btn.disabled = false;
      btn.textContent = defaultLabel;
    }
  });
})();
