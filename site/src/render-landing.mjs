import { escapeHtml, brandTextHtml, localePath, canonicalUrl } from "./brand.mjs";
import { COMMON } from "./i18n-common.mjs";
import { ICONS, buildSoftwareAppLd, renderPrelaunchBox, renderShell } from "./render-shell.mjs";
import { LANDING } from "./content-landing.mjs";
export function renderLandingPage({ lang, releaseLive, releaseDownloadUrl = "", networkItems = [] }) {
  const L = LANDING[lang];
  const hero = L.hero;

  const sampleNotesHtml = hero.sampleNotes.map((line) => `
            <div class="memo-preview-line">
              <span class="memo-preview-bullet">-</span>
              <span>${escapeHtml(line)}</span>
            </div>`).join("");

  const dialsHtml = hero.dials.map((d) => `
            <div class="dial-item">
              <span>${escapeHtml(d.name)}</span>
              <strong>${escapeHtml(d.val)}</strong>
            </div>`).join("");

  const pillarsHtml = L.pillars.items.map((it) => `
      <div class="state">
        <span class="badge ${it.tone}">${escapeHtml(it.badge)}</span>
        <h3>${escapeHtml(it.title)}</h3>
        <p>${escapeHtml(it.body)}</p>
      </div>`).join("");

  const specsHtml = L.deploy.specs.map((s) => `<dt>${escapeHtml(s.k)}</dt><dd>${escapeHtml(s.v)}</dd>`).join("");
  const faqHtml = L.faq.map((f, idx) => `
      <details class="faq-item"${idx === 0 ? " open" : ""}>
        <summary>${escapeHtml(f.q)}</summary>
        <p>${escapeHtml(f.a)}</p>
      </details>`).join("");

  const mainHtml = `
<main>
  <section class="hero">
    <div class="wrap">
      <div class="hero-grid">
        <div class="hero-text">
          <p class="eyebrow">${brandTextHtml(hero.eyebrow)}</p>
          <h1 class="hero-title">${escapeHtml(hero.title)}</h1>
          <p class="hero-lede">${escapeHtml(hero.lede)}</p>
          <div class="entry">
            <p class="head"><b>${escapeHtml(hero.entryHead)}</b></p>
            <p>${escapeHtml(hero.entryBody)}</p>
          </div>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#download"><span class="when-waitlist btn-inline">${ICONS.mail}${escapeHtml(hero.ctaWaitlist)}</span><span class="when-live btn-inline">${ICONS.download}${escapeHtml(hero.ctaLive)}</span></a>
            <a class="btn" href="${localePath(lang, "vs-web-clippers")}">${escapeHtml(hero.ctaSecondary)}</a>
          </div>
          <div class="hero-meta">${hero.metaItems.map((m) => `<span><i class="dot"></i>${escapeHtml(m)}</span>`).join("")}</div>
        </div>
        <aside class="console-card" aria-label="${escapeHtml(hero.consoleTitle)}">
          <div class="console-bar"><span>${escapeHtml(hero.consoleTitle)}</span><span>${escapeHtml(hero.consoleBadge)}</span></div>
          <div class="console-stage">
            <div class="memo-preview-list">${sampleNotesHtml}
            </div>
            <div class="console-dials">${dialsHtml}</div>
          </div>
        </aside>
      </div>
    </div>
  </section>

  <section class="section band">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${escapeHtml(L.pillars.eyebrow)}</p>
        <h2>${escapeHtml(L.pillars.title)}</h2>
        <p>${escapeHtml(L.pillars.lead)}</p>
      </div>
      <div class="states">${pillarsHtml}</div>
    </div>
  </section>

  <section class="section" id="download">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${escapeHtml(L.deploy.eyebrow)}</p>
        <h2>${escapeHtml(L.deploy.title)}</h2>
        <p>${escapeHtml(L.deploy.lead)}</p>
      </div>
      <div class="download">
        <div>${renderPrelaunchBox({ lang, deployCopy: L.deploy, releaseLive, downloadUrl: releaseDownloadUrl || "#download" })}</div>
        <div>
          <h3>${escapeHtml(L.deploy.specTitle)}</h3>
          <dl>${specsHtml}</dl>
        </div>
      </div>
    </div>
  </section>

  <section class="section band" id="faq">
    <div class="wrap">
      <div class="section-head">
        <p class="eyebrow">${escapeHtml(L.faqHead.eyebrow)}</p>
        <h2>${escapeHtml(L.faqHead.title)}</h2>
      </div>
      <div class="faq">${faqHtml}</div>
    </div>
  </section>
</main>`;

  const appLd = buildSoftwareAppLd({
    lang,
    slug: "",
    description: L.meta.description,
    releaseLive,
    releaseDownloadUrl,
  });

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: L.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return renderShell({
    lang,
    slug: "",
    title: L.meta.title,
    description: L.meta.description,
    jsonLdItems: [appLd, faqLd],
    releaseLive,
    networkItems,
    promo: true,
    mainHtml,
  });
}

