import { SITE_ORIGIN, SUPPORTED_LANGS, X_DEFAULT_LANG, canonicalUrl } from "./brand.mjs";
export { renderLandingPage } from "./render-landing.mjs";
export { renderComparePage } from "./render-compare.mjs";
export const ALL_PAGE_SLUGS = ["", "vs-web-clippers"];

export function renderSitemapXml() {
  const urls = [];
  for (const lang of SUPPORTED_LANGS) {
    for (const slug of ALL_PAGE_SLUGS) {
      const loc = canonicalUrl(lang, slug);
      const links = [
        ...SUPPORTED_LANGS.map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt}" href="${canonicalUrl(alt, slug)}"/>`),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${canonicalUrl(X_DEFAULT_LANG, slug)}"/>`,
      ].join("\n");
      urls.push(`  <url>\n    <loc>${loc}</loc>\n${links}\n  </url>`);
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

export function renderRobotsTxt() {
  return `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
}

export function renderLlmsTxt({ releaseLive }) {
  return [
    "# Tiny Memo",
    "",
    "> Tiny Memo is a Chrome Manifest V3 browser extension for collecting selected web text snippets into clean Markdown lists, built by IF9 Studio LLC.",
    "",
    `- Canonical site: ${SITE_ORIGIN}/`,
    `- Status: ${releaseLive ? "Released" : "Pre-launch waitlist"}`,
    "- Capture triggers: Context menu, customizable shortcut (Alt+Q / MacCtrl+Q), inline selection buttons, and experimental per-site hover icons",
    "- Export format: Markdown bullet list (- snippet) with Copy as Markdown and Copy & Clear",
    "- Privacy: Local chrome.storage.local only; optional local TTS connects only to http://localhost:5020",
    `- Comparison: ${SITE_ORIGIN}/vs-web-clippers`,
  ].join("\n") + "\n";
}

export function renderRedirects() {
  return [
    "/en / 301",
    "/en/* /:splat 301",
    "/pt /pt-br/ 301",
    "/pt/* /pt-br/:splat 301",
    "/pt-BR /pt-br/ 301",
    "/pt-BR/* /pt-br/:splat 301",
    "/zh /zh-cn/ 301",
    "/zh/* /zh-cn/:splat 301",
    "/zh-CN /zh-cn/ 301",
    "/zh-CN/* /zh-cn/:splat 301",
    "/zh-TW /zh-tw/ 301",
    "/zh-TW/* /zh-tw/:splat 301",
  ].join("\n") + "\n";
}
