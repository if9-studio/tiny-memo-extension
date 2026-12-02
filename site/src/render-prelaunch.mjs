import { HUB_ORIGIN, canonicalUrl, escapeHtml } from "./brand.mjs";
import { COMMON } from "./i18n-common.mjs";
import { ICONS } from "./icons.mjs";

const ORGANIZATION_LD = {
  "@type": "Organization",
  "@id": `${HUB_ORIGIN}/#organization`,
  name: "if9 Studio",
  legalName: "IF9 Studio LLC",
  url: `${HUB_ORIGIN}/`,
};


export function buildSoftwareAppLd({ lang, slug, description, releaseLive, releaseDownloadUrl }) {
  const ui = COMMON[lang];
  const appLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: ui.brandName,
    operatingSystem: "Chrome, Edge, Chromium",
    applicationCategory: "BrowserApplication",
    inLanguage: lang,
    url: canonicalUrl(lang, slug),
    description,
    publisher: ORGANIZATION_LD,
  };
  if (releaseLive && releaseDownloadUrl) {
    appLd.downloadUrl = releaseDownloadUrl;
  }
  return appLd;
}

export function renderPrelaunchBox({ lang, deployCopy, releaseLive, downloadUrl = "#download" }) {
  const releaseState = releaseLive ? "live" : "waitlist";
  return `
      <div class="prelaunch-box" data-prelaunch-root data-app="tiny-memo" data-platform="extension" data-release-state="${releaseState}">
        <div data-release-live class="when-live">
          <p style="color: var(--ink-2); margin-bottom: 16px">${escapeHtml(deployCopy.liveSub)}</p>
          <a class="btn btn-primary" data-release-download href="${escapeHtml(downloadUrl)}">${ICONS.download}${escapeHtml(deployCopy.liveCta)}</a>
        </div>
        <div data-release-waitlist class="when-waitlist">
          <p style="margin-bottom: 10px"><span class="badge warn">${escapeHtml(deployCopy.waitlistBadge)}</span></p>
          <p style="color: var(--ink-2)">${escapeHtml(deployCopy.waitlistSub)}</p>
          <form class="waitlist-form" data-waitlist-form novalidate>
            <label class="sr-only" for="waitlist-email-${lang}">${escapeHtml(deployCopy.waitlistPlaceholder)}</label>
            <input id="waitlist-email-${lang}" type="email" name="email" autocomplete="email" required placeholder="${escapeHtml(deployCopy.waitlistPlaceholder)}">
            <button class="btn btn-primary" type="submit" data-label="${escapeHtml(deployCopy.waitlistBtn)}">${ICONS.mail}${escapeHtml(deployCopy.waitlistBtn)}</button>
          </form>
          <p class="waitlist-msg" data-waitlist-msg role="status" aria-live="polite"></p>
          <p class="waitlist-promise">${escapeHtml(deployCopy.waitlistPromise)}</p>
        </div>
      </div>`;
}

