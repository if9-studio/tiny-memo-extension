import { escapeHtml, brandTextHtml, localePath, canonicalUrl } from "./brand.mjs";
import { COMMON } from "./i18n-common.mjs";
import { ICONS, buildSoftwareAppLd, renderPrelaunchBox, renderShell } from "./render-shell.mjs";
import { COMPARE } from "./content-compare.mjs";
export function renderComparePage({ lang, releaseLive, releaseDownloadUrl = "", networkItems = [] }) {
  const ui = COMMON[lang];
  const cmp = COMPARE[lang];

  const mainHtml = `
<main class="wrap doc">
  <article class="doc-main">
    <div class="chapter-head">
      <span class="chapter-label">${ICONS.sliders}${escapeHtml(ui.brandName)}</span>
      <h1>${escapeHtml(cmp.title)}</h1>
      <p class="lede">${escapeHtml(cmp.lede)}</p>
    </div>
    <section id="fit">
      <h2>${escapeHtml(cmp.whoHead)}</h2>
      <ul class="facts">
        ${cmp.whoList.map((w) => `<li><b>${escapeHtml(w.who)}</b>${escapeHtml(w.fit)}</li>`).join("")}
      </ul>
    </section>
    <section id="matrix">
      <div class="table-wrap">
        <table class="spec">
          <thead>
            <tr>
              <th>${escapeHtml(cmp.tableHead.feature)}</th>
              <th>${escapeHtml(cmp.tableHead.tinyMemo)}</th>
              <th>${escapeHtml(cmp.tableHead.cloudClipper)}</th>
              <th>${escapeHtml(cmp.tableHead.vaultClipper)}</th>
            </tr>
          </thead>
          <tbody>
            ${cmp.rows.map((r) => `<tr><td>${escapeHtml(r.f)}</td><td class="yes">${escapeHtml(r.tinyMemo)}</td><td>${escapeHtml(r.cloudClipper)}</td><td>${escapeHtml(r.vaultClipper)}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </section>
    <section id="compare-faq">
      <div class="faq">
        ${cmp.faq.map((f, idx) => `<details class="faq-item"${idx === 0 ? " open" : ""}><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`).join("")}
      </div>
    </section>
    <nav class="pager" aria-label="${escapeHtml(ui.navLabel)}">
      <a class="prev" href="${localePath(lang, "")}"><span>${escapeHtml(ui.prevLabel)}</span>${escapeHtml(ui.nav.overview)}</a>
      <a class="next" href="${localePath(lang, "")}#download"><span>${escapeHtml(ui.nextLabel)}</span>${escapeHtml(ui.footer.downloadLink)}</a>
    </nav>
  </article>
</main>`;

  const appLd = buildSoftwareAppLd({
    lang,
    slug: "vs-web-clippers",
    description: cmp.description,
    releaseLive,
    releaseDownloadUrl,
  });

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: cmp.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.brandName, item: canonicalUrl(lang, "") },
      { "@type": "ListItem", position: 2, name: cmp.title, item: canonicalUrl(lang, "vs-web-clippers") },
    ],
  };

  return renderShell({
    lang,
    slug: "vs-web-clippers",
    title: `${cmp.title} — ${ui.brandName}`,
    description: cmp.description,
    jsonLdItems: [appLd, faqLd, breadcrumbLd],
    releaseLive,
    networkItems,
    ogType: "article",
    mainHtml,
  });
}

