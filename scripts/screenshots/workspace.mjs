import { readFileSync } from "node:fs";

const workspaceCss = ["workspace.css", "workspace-ledger.css", "workspace-composer.css"]
  .map(file => readFileSync(new URL(`./${file}`, import.meta.url), "utf8")).join("\n");

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);
}

export function renderWorkspaceHtml({ locale, theme, sceneKey, fixtures, iconDataUri }) {
  const loc = fixtures.locales[locale];
  const scene = loc.scenes[sceneKey];
  const ws = loc.workspace;
  const noteCount = scene.notes.length;

  let bodyHtml = "";

  if (sceneKey === "01-inline-selection-capture") {
    bodyHtml = `
      <article class="reading-card">
        <div class="eyebrow">${escapeHtml(scene.eyebrow)}</div>
        <h1>${escapeHtml(scene.headline)}</h1>
        <p class="byline">${escapeHtml(scene.byline)}</p>
        <div class="essay-body">
          ${scene.paragraphs
            .map((p, idx) => `<p data-para="${idx}">${escapeHtml(p)}</p>`)
            .join("\n")}
        </div>
      </article>
    `;
  } else if (sceneKey === "02-popup-memo-stream") {
    bodyHtml = `
      <section class="reading-card">
        <div class="eyebrow">${escapeHtml(scene.eyebrow)}</div>
        <h1>${escapeHtml(scene.headline)}</h1>
        <p class="byline">${escapeHtml(scene.byline)}</p>
        <div class="ledger-list">
          ${scene.entries
            .map(
              (item) => `
            <div class="ledger-row">
              <div class="ledger-meta">
                <span class="time-pill">${escapeHtml(item.time)}</span>
                <span class="domain-pill">${escapeHtml(item.domain)}</span>
                <strong>${escapeHtml(item.title)}</strong>
              </div>
              <p>${escapeHtml(item.excerpt)}</p>
            </div>`
            )
            .join("\n")}
        </div>
      </section>
    `;
  } else if (sceneKey === "03-instant-search-tag-filter") {
    bodyHtml = `
      <section class="reading-card">
        <div class="eyebrow">${escapeHtml(scene.eyebrow)}</div>
        <h1>${escapeHtml(scene.headline)}</h1>
        <div class="search-toolbar">
          <div class="search-box">
            <span class="search-label">${escapeHtml(scene.searchLabel)}</span>
            <span class="search-query">${escapeHtml(scene.searchQuery)}</span>
          </div>
          <div class="tag-row">
            ${scene.tags
              .map(
                (tag) =>
                  `<span class="tag-chip ${tag === scene.activeTag ? "is-active" : ""}">${escapeHtml(tag)}</span>`
              )
              .join("")}
          </div>
        </div>
        <div class="result-list">
          ${scene.cards
            .map(
              (card, idx) => `
            <div class="result-card ${idx === scene.hoverTargetIndex ? "is-hovered" : ""}" data-card="${idx}">
              <div class="result-head">
                <span class="tag-pill">${escapeHtml(card.tag)}</span>
                <span class="domain-pill">${escapeHtml(card.domain)}</span>
              </div>
              <h3>${escapeHtml(card.title)}</h3>
              <p class="hover-target-p">${escapeHtml(card.snippet)}</p>
            </div>`
            )
            .join("\n")}
        </div>
      </section>
    `;
  } else if (sceneKey === "04-quick-note-composer") {
    bodyHtml = `
      <div class="split-reading">
        <article class="reading-card compact">
          <div class="eyebrow">${escapeHtml(scene.eyebrow)}</div>
          <h1>${escapeHtml(scene.headline)}</h1>
          <p class="byline">${escapeHtml(scene.byline)}</p>
          <div class="essay-body">
            ${scene.articleParagraphs
              .map((p, idx) => `<p data-para="${idx}">${escapeHtml(p)}</p>`)
              .join("\n")}
          </div>
        </article>
        <section class="composer-card">
          <div class="composer-head">
            <span class="eyebrow">${escapeHtml(scene.composer.title)}</span>
            <span class="saved-pill">${escapeHtml(scene.composer.savedNotice)}</span>
          </div>
          <div class="source-line">${escapeHtml(scene.composer.sourceLabel)}</div>
          <div class="tag-row">
            ${scene.composer.tagChips
              .map((tag, i) => `<span class="tag-chip ${i === 0 ? "is-active" : ""}">${escapeHtml(tag)}</span>`)
              .join("")}
          </div>
          <div class="composer-editor">
            <div class="composer-title">${escapeHtml(scene.composer.draftTitle)}</div>
            <p class="composer-body">${escapeHtml(scene.composer.draftBody)}</p>
          </div>
        </section>
      </div>
    `;
  } else if (sceneKey === "05-markdown-export-locale") {
    bodyHtml = `
      <section class="reading-card">
        <div class="eyebrow">${escapeHtml(scene.eyebrow)}</div>
        <h1>${escapeHtml(scene.headline)}</h1>
        <p class="byline">${escapeHtml(scene.byline)}</p>
        <div class="export-grid">
          <div class="export-panel">
            <div class="export-panel-head">
              <strong>${escapeHtml(scene.markdownTitle)}</strong>
              <span class="format-badge">Markdown</span>
            </div>
            <pre class="code-block">${escapeHtml(scene.markdownLines.join("\n"))}</pre>
          </div>
          <div class="export-panel">
            <div class="export-panel-head">
              <strong>${escapeHtml(scene.jsonTitle)}</strong>
              <span class="format-badge">JSON</span>
            </div>
            <pre class="code-block">${escapeHtml(scene.jsonPreview)}</pre>
            <div class="appearance-strip">${escapeHtml(scene.appearanceNote)}</div>
          </div>
        </div>
      </section>
    `;
  }

  return `<!doctype html>
<html lang="${escapeHtml(locale)}" data-theme="${escapeHtml(theme)}">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(scene.tabTitle)}</title>
  <style>
${workspaceCss}  </style>
</head>
<body>
  <header class="browser-bar">
    <div class="traffic" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="url-bar">
      <span>${escapeHtml(scene.url)}</span>
      <span>${escapeHtml(ws.brandLabel)}</span>
    </div>
    <div class="bar-right">
      <span class="pill">${escapeHtml(ws.researcherBadge)}</span>
      <span class="pill">${escapeHtml(theme === "light" ? ws.themeLight : ws.themeDark)} · ${escapeHtml(ws.localeLabel)}</span>
      <span class="ext-toolbar-btn">
        <img src="${iconDataUri}" alt="" />
        <span>${escapeHtml(ws.extensionHint)}</span>
        <span class="count-badge">${noteCount}</span>
      </span>
    </div>
  </header>
  <main class="workspace">
    ${bodyHtml}
  </main>
</body>
</html>`;
}
