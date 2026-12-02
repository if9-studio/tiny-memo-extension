export function buildPopupThemeCss(theme) {
  if (theme === "light") {
    return `
      :root {
        --bg: #fcfcfa;
        --surface: #f2f2ec;
        --input-bg: #ffffff;
        --line: rgba(23, 25, 29, 0.14);
        --ink: #17191d;
        --ink-2: #4b5059;
        --ink-3: #6e7580;
        --accent: #2c8a43;
        --accent-hover: #237237;
        --danger: #b83c36;
      }
      body {
        background-color: var(--bg);
        color: var(--ink-2);
      }
      textarea#notesDisplay,
      select#ttsVoiceSelect {
        font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "PingFang SC", sans-serif;
      }
      textarea#notesDisplay {
        min-height: 146px;
        font-size: 12.5px;
        line-height: 1.48;
      }
      .lang-menu ul {
        box-shadow: 0 12px 28px rgba(23, 25, 29, 0.14);
      }
      .lang-option:hover,
      .lang-option[aria-checked="true"] {
        background-color: rgba(23, 25, 29, 0.06);
      }
      .delete-rule-btn:hover {
        background-color: rgba(23, 25, 29, 0.06);
      }
      .btn-secondary,
      #copyMarkdownBtn {
        background-color: #e7e7df;
        color: #17191d;
        border: 1px solid rgba(23, 25, 29, 0.14);
      }
      .btn-secondary:hover,
      #copyMarkdownBtn:hover {
        background-color: #dcdcd2;
      }
      .status-banner[data-kind="error"] {
        color: #9f292e;
        background-color: #fdf1f1;
      }
      .status-banner[data-kind="success"] {
        color: #1f6c33;
        background-color: #eef8f0;
      }
    `;
  }
  return `
    :root {
      --bg: #171b22;
      --surface: #1f242e;
      --input-bg: #11141a;
      --line: rgba(255, 255, 255, 0.12);
      --ink: #f2f4f7;
      --ink-2: #c2c8d2;
      --ink-3: #868e9c;
      --accent: #52c46a;
      --accent-hover: #44b15b;
      --danger: #e06c75;
    }
    textarea#notesDisplay,
    select#ttsVoiceSelect {
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "PingFang SC", sans-serif;
    }
    textarea#notesDisplay {
      min-height: 146px;
      font-size: 12.5px;
      line-height: 1.48;
    }
    .btn-primary,
    #clearNotesBtn {
      background-color: #3da354;
      color: #ffffff;
    }
  `;
}

export function renderCompositorHtml({ bgDataUri, popupDataUri, theme }) {
  const borderColor = theme === "light" ? "rgba(23, 25, 29, 0.16)" : "rgba(255, 255, 255, 0.16)";
  const shadow =
    theme === "light"
      ? "0 24px 60px rgba(23, 25, 29, 0.22), 0 4px 12px rgba(23, 25, 29, 0.1)"
      : "0 28px 68px rgba(0, 0, 0, 0.65), 0 4px 14px rgba(0, 0, 0, 0.35)";
  const caretFill = theme === "light" ? "#fcfcfa" : "#171b22";

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    * { box-sizing: border-box; }
    html, body {
      margin: 0;
      padding: 0;
      width: 1440px;
      height: 900px;
      overflow: hidden;
      position: relative;
      background: transparent;
    }
    .bg-layer {
      position: absolute;
      inset: 0;
      width: 1440px;
      height: 900px;
      display: block;
    }
    .popup-shell {
      position: absolute;
      top: 58px;
      right: 22px;
      width: 420px;
      border-radius: 12px;
      border: 1px solid ${borderColor};
      box-shadow: ${shadow};
      overflow: visible;
      background: ${caretFill};
    }
    .popup-shell::before {
      content: "";
      position: absolute;
      top: -6px;
      right: 54px;
      width: 11px;
      height: 11px;
      transform: rotate(45deg);
      background: ${caretFill};
      border-left: 1px solid ${borderColor};
      border-top: 1px solid ${borderColor};
    }
    .popup-img {
      display: block;
      width: 418px;
      height: auto;
      border-radius: 11px;
    }
  </style>
</head>
<body>
  <img class="bg-layer" src="${bgDataUri}" alt="" />
  <div class="popup-shell">
    <img class="popup-img" src="${popupDataUri}" alt="" />
  </div>
</body>
</html>`;
}
