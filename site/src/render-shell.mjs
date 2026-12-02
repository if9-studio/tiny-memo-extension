// Pure HTML, Sitemap, robots.txt, llms.txt, and _redirects renderer (10 languages x 2 routes = 20 pages).
import {
  HUB_ORIGIN,
  LANG_LABELS,
  SITE_ORIGIN,
  SUPPORTED_LANGS,
  X_DEFAULT_LANG,
  brandTextHtml,
  canonicalUrl,
  escapeHtml,
  if9HubHref,
  localePath,
} from "./brand.mjs";
import { COMMON } from "./i18n-common.mjs";
import { LANDING } from "./content-landing.mjs";
import { COMPARE } from "./content-compare.mjs";

import { ICONS } from "./icons.mjs";
export { ICONS } from "./icons.mjs";

export { buildSoftwareAppLd, renderPrelaunchBox } from "./render-prelaunch.mjs";

function serializeJsonLd(items) {
  return JSON.stringify(items).replace(/</g, "\\u003c");
}

export function renderShell({
  lang,
  slug,
  title,
  description,
  jsonLdItems,
  releaseLive,
  networkItems = [],
  promo = false,
  ogType = "website",
  mainHtml,
}) {
  const ui = COMMON[lang];
  const releaseState = releaseLive ? "live" : "waitlist";
  const canonical = canonicalUrl(lang, slug);
  const ogImage = `${SITE_ORIGIN}/assets/og-card.svg`;
  const homeHref = localePath(lang, "");
  const deployAnchorHref = slug === "" ? "#download" : `${homeHref}#download`;

  const alternatesHtml = [
    ...SUPPORTED_LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${canonicalUrl(l, slug)}">`),
    `<link rel="alternate" hreflang="x-default" href="${canonicalUrl(X_DEFAULT_LANG, slug)}">`,
  ].join("\n  ");

  const navItems = [
    { href: homeHref, label: ui.nav.overview, current: slug === "" },
    { href: localePath(lang, "vs-web-clippers"), label: ui.nav.compare, current: slug === "vs-web-clippers" },
    { href: deployAnchorHref, label: ui.nav.release, current: false },
  ];

  const langMenuHtml = SUPPORTED_LANGS.map((l) => (
    `<li data-locale="${l}"><a href="${localePath(l, slug)}" hreflang="${l}" lang="${l}" role="menuitemradio" aria-checked="${l === lang ? "true" : "false"}"${l === lang ? ' aria-current="true"' : ""}><span>${escapeHtml(LANG_LABELS[l])}</span>${l === lang ? ICONS.check : ""}</a></li>`
  )).join("");

  const networkSectionHtml = Array.isArray(networkItems) && networkItems.length > 0
    ? `
    <div class="seo-network">
      <h4>${brandTextHtml(ui.footer.networkHeading)}</h4>
      <ul>
        ${networkItems.map((item) => `<li><a href="${escapeHtml(item.href)}">${escapeHtml(item.anchor_label || item.anchor || item.title || item.name)}</a></li>`).join("")}
      </ul>
    </div>`
    : "";

  const promoHtml = promo
    ? `
<aside class="if9-promo" aria-label="${escapeHtml(ui.promo.eyebrow)}">
  <div class="wrap">
    <div class="if9-promo-card">
      <div>
        <p class="eyebrow">${brandTextHtml(ui.promo.eyebrow)}</p>
        <h3>${brandTextHtml(ui.promo.title)}</h3>
        <p>${brandTextHtml(ui.promo.body)}</p>
      </div>
      <a class="btn" href="${if9HubHref(lang, "/")}">${brandTextHtml(ui.promo.cta)} ${ICONS.arrowRight}</a>
    </div>
  </div>
</aside>`
    : "";

  return `<!doctype html>
<html lang="${lang}" data-release-state="${releaseState}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  ${alternatesHtml}
  <meta property="og:type" content="${escapeHtml(ogType)}">
  <meta property="og:site_name" content="${escapeHtml(ui.brandName)}">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/assets/icon.svg">
  <link rel="stylesheet" href="/assets/site.css">
  <script>try{document.documentElement.setAttribute("data-theme",localStorage.getItem("tiny-memo-site-theme")==="light"?"light":"dark")}catch(e){}</script>
  <script type="application/ld+json">${serializeJsonLd(jsonLdItems)}</script>
</head>
<body>

<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${homeHref}"><img src="/assets/icon.svg" alt="" width="26" height="26">${escapeHtml(ui.brandName)}<span class="brand-sub">${escapeHtml(ui.brandSub)}</span></a>
    <nav class="nav" aria-label="${escapeHtml(ui.navLabel)}">
      ${navItems.map((n) => `<a href="${n.href}"${n.current ? ' aria-current="page"' : ""}>${escapeHtml(n.label)}</a>`).join("\n      ")}
    </nav>
    <div class="header-tools">
      <details class="lang-menu" data-lang-menu>
        <summary aria-label="${escapeHtml(ui.langSwitchLabel)}" title="${escapeHtml(ui.langSwitchLabel)}">${ICONS.globe}</summary>
        <ul data-lang-list role="menu" aria-label="${escapeHtml(ui.langSwitchLabel)}">${langMenuHtml}</ul>
      </details>
      <button class="icon-btn" type="button" data-theme-toggle aria-label="${escapeHtml(ui.themeToggleInit)}" title="${escapeHtml(ui.themeToggleInit)}">${ICONS.sun}${ICONS.moon}</button>
      <a class="btn btn-primary btn-sm" href="${deployAnchorHref}"><span class="when-live btn-inline">${ICONS.download}<span class="btn-label">${escapeHtml(ui.headerCtaLive)}</span></span><span class="when-waitlist btn-inline">${ICONS.mail}<span class="btn-label">${escapeHtml(ui.headerCtaWaitlist)}</span></span></a>
      <button class="icon-btn menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-label="${escapeHtml(ui.openMenu)}">${ICONS.menu}</button>
    </div>
  </div>
</header>

${mainHtml}
${promoHtml}

<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div>
        <a class="brand" href="${homeHref}"><img src="/assets/icon.svg" alt="" width="26" height="26">${escapeHtml(ui.brandName)}</a>
        <p class="fine">${escapeHtml(ui.footer.blurb)}</p>
        <p class="fine">${brandTextHtml(ui.footer.madeBy)} · <a href="${if9HubHref(lang, "/")}">if9.cool</a></p>
      </div>
      <div>
        <h4>${escapeHtml(ui.footer.colCompare)}</h4>
        <ul>
          <li><a href="${localePath(lang, "vs-web-clippers")}">${escapeHtml(ui.footer.vsLink)}</a></li>
          <li><a href="${deployAnchorHref}">${escapeHtml(ui.footer.downloadLink)}</a></li>
        </ul>
      </div>
      <div>
        <h4>${brandTextHtml(ui.footer.colLegal)}</h4>
        <ul>
          <li><a href="${if9HubHref(lang, "/products/tiny-memo")}">${brandTextHtml(ui.footer.hubProductLink)}</a></li>
          <li><a href="${if9HubHref(lang, "/legal/terms")}">${escapeHtml(ui.footer.terms)}</a></li>
          <li><a href="${if9HubHref(lang, "/legal/privacy")}">${escapeHtml(ui.footer.privacy)}</a></li>
          <li><a href="${if9HubHref(lang, "/legal/refund")}">${escapeHtml(ui.footer.refund)}</a></li>
        </ul>
      </div>
      <div>
        <h4>if9</h4>
        <ul>
          <li><a href="${if9HubHref(lang, "/")}">if9.cool</a></li>
          <li><a href="mailto:hello@if9.cool">hello@if9.cool</a></li>
        </ul>
      </div>
    </div>${networkSectionHtml}
  </div>
</footer>

<script src="/assets/site-text.js" defer></script>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

