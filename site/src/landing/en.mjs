export default {
  meta: {
    title: "Tiny Memo — Collect Web Text Snippets into Clean Markdown Lists",
    description: "Tiny Memo is a lightweight Chrome MV3 extension that saves selected web snippets into a Markdown bullet list via context menu, shortcut, or inline button, with optional local TTS.",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "A small Chrome extension for gathering selected text snippets across web pages into a single Markdown list — ready to copy and clear in one click.",
    entryHead: "Capture the sentence, not the whole web page.",
    entryBody: "Save excerpts with a right-click, keyboard shortcut, or inline selection button without creating an account or syncing to a cloud database.",
    ctaWaitlist: "Get notified at launch",
    ctaLive: "Install Tiny Memo",
    ctaSecondary: "Compare with Web Clippers",
    metaItems: ["Chrome MV3", "Local storage only", "10 UI languages"],
    consoleTitle: "Popup · Markdown Queue",
    consoleBadge: "3 notes",
    sampleNotes: [
      "Every snippet lands as a clean Markdown bullet item.",
      "Multi-line selections merge into a single tidy line by default.",
      "Copy as Markdown or Copy & Clear straight to your clipboard.",
    ],
    dials: [
      { name: "Shortcut", val: "Alt+Q / ⌃Q" },
      { name: "Merge lines", val: "On by default" },
      { name: "Local TTS", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "Core workflow",
    title: "Built for fast excerpt capture, not heavy archiving",
    lead: "Every capture path writes directly to chrome.storage.local on your browser and formats clean Markdown bullets on export.",
    items: [
      { badge: "Menu", tone: "good", title: "Right-click context menu", body: "Select any passage on a web page, right-click, and choose Add to Tiny Memo to append it immediately." },
      { badge: "Shortcut", tone: "", title: "Customizable keyboard shortcut", body: "Trigger capture instantly with Alt+Q (or MacCtrl+Q) and customize the binding in Chrome extension shortcuts." },
      { badge: "Inline", tone: "sky", title: "Selection & hover buttons", body: "Show Add to Memo and Play Voice buttons near your selection, plus optional hover icons on configured site selectors." },
      { badge: "Format", tone: "good", title: "Single-line Markdown merge", body: "Collapse accidental line breaks from PDFs or web layouts into one clean `- item` line, toggleable anytime." },
      { badge: "Voice", tone: "", title: "Optional local TTS playback", body: "Connect to a local TTS server on localhost:5020 to read selected snippets aloud with selectable voices or auto-read." },
      { badge: "Privacy", tone: "warn", title: "Zero accounts, 10 languages", body: "All notes and per-site CSS rules stay in local browser storage. Supports 10 UI languages with System detection." },
    ],
  },
  deploy: {
    eyebrow: "Release status",
    title: "Coming to Chrome Web Store",
    lead: "Tiny Memo is completing final Chrome Web Store packaging and multi-language QA.",
    liveSub: "Tiny Memo is available for Chrome and Chromium browsers.",
    liveCta: "Open Chrome Web Store",
    waitlistBadge: "Pre-launch waitlist",
    waitlistSub: "Leave an email address to receive one launch notification when Tiny Memo opens on the Chrome Web Store.",
    waitlistPlaceholder: "you@example.com",
    waitlistBtn: "Notify me at launch",
    waitlistPromise: "Used only for a single release notification email in your language. No newsletters or tracking.",
    specTitle: "Extension specs",
    specs: [
      { k: "Manifest", v: "Chrome Manifest V3" },
      { k: "Capture triggers", v: "Context menu · Shortcut · Inline / Hover" },
      { k: "Export format", v: "Markdown bullet list (- note)" },
      { k: "Optional TTS", v: "Local HTTP (localhost:5020)" },
      { k: "Storage & accounts", v: "chrome.storage.local · Zero accounts" },
    ],
  },
  faqHead: {
    eyebrow: "Questions",
    title: "Common questions",
  },
  faq: [
    {
      q: "Does Tiny Memo upload my collected snippets to any cloud server?",
      a: "No. Collected notes, settings, and custom site CSS selector rules are stored only in chrome.storage.local inside your browser. The only optional network request is to your own local TTS service at http://localhost:5020 when you use voice playback.",
    },
    {
      q: "What happens when I click Copy & Clear?",
      a: "Tiny Memo formats every collected note as a Markdown list (`- item`), writes it to your system clipboard, and clears the local queue so you are ready for the next reading session.",
    },
    {
      q: "How do site selector rules work for hover buttons?",
      a: "When experimental hover icons are enabled, you can add domain + CSS selector pairs (or grab the current tab domain in one click) so hover icons appear only on the chat messages or article paragraphs you care about.",
    },
    {
      q: "Can I use Tiny Memo without running a local TTS server?",
      a: "Yes. Text collection, multiline merging, context menu, keyboard shortcut, and Markdown export work completely standalone without any TTS server running.",
    },
  ],
};
