export default {
  meta: {
    title: "Tiny Memo — Web-Textstellen als saubere Markdown-Liste sammeln",
    description: "Tiny Memo ist eine schlanke Chrome-MV3-Erweiterung, die markierte Web-Texte per Kontextmenü, Tastenkürzel oder Inline-Button als Markdown-Liste sammelt – optional mit lokalem TTS.",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "Eine kompakte Chrome-Erweiterung, um markierte Textausschnitte quer durch das Web als Markdown-Liste zu sammeln – mit einem Klick kopiert und geleert.",
    entryHead: "Nur der Satz, den du brauchst – nicht die ganze Webseite.",
    entryBody: "Speichere Zitate per Rechtsklick, Tastenkürzel oder Inline-Button ganz ohne Konto und ohne Cloud-Datenbank.",
    ctaWaitlist: "Beim Start erinnern",
    ctaLive: "Tiny Memo installieren",
    ctaSecondary: "Mit Web-Clippern vergleichen",
    metaItems: ["Chrome MV3", "Nur lokaler Speicher", "10 Oberflächensprachen"],
    consoleTitle: "Popup · Markdown-Liste",
    consoleBadge: "3 Notizen",
    sampleNotes: [
      "Jeder Ausschnitt landet als sauberer Markdown-Aufzählungspunkt.",
      "Mehrzeilige Markierungen werden standardmäßig einzeilig verbunden.",
      "Als Markdown kopieren oder direkt kopieren & leeren.",
    ],
    dials: [
      { name: "Tastenkürzel", val: "Alt+Q / ⌃Q" },
      { name: "Zeilen verbinden", val: "Standard an" },
      { name: "Lokales TTS", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "Kernablauf",
    title: "Gemacht für schnelle Exzerpte statt schwerer Archive",
    lead: "Jeder Erfassungsweg schreibt direkt in chrome.storage.local im Browser und formatiert beim Export sauberes Markdown.",
    items: [
      { badge: "Menü", tone: "good", title: "Rechtsklick-Kontextmenü", body: "Text auf einer Webseite markieren, rechtsklicken und Zu Tiny Memo hinzufügen wählen." },
      { badge: "Kürzel", tone: "", title: "Anpassbares Tastenkürzel", body: "Mit Alt+Q (oder MacCtrl+Q) sofort erfassen – in den Chrome-Erweiterungskürzeln frei belegbar." },
      { badge: "Inline", tone: "sky", title: "Auswahl- & Hover-Buttons", body: "Zeige Buttons für Notiz und Vorlesen direkt an der Auswahl sowie optionale Hover-Symbole per Domain-Regel." },
      { badge: "Format", tone: "good", title: "Einzeilige Markdown-Zusammenführung", body: "Fasst unbeabsichtigte Zeilenumbrüche zu einer ordentlichen `- Notiz`-Zeile zusammen (jederzeit umschaltbar)." },
      { badge: "Stimme", tone: "", title: "Optionales lokales TTS", body: "Verbindet sich auf Wunsch mit deinem lokalen TTS-Dienst unter localhost:5020 samt Stimmenwahl und Auto-Vorlesen." },
      { badge: "Privat", tone: "warn", title: "Null Konten · 10 Sprachen", body: "Alle Notizen und CSS-Regeln bleiben im lokalen Browserspeicher. 10 Sprachen mit System-Erkennung." },
    ],
  },
  deploy: {
    eyebrow: "Veröffentlichungsstatus",
    title: "Bald im Chrome Web Store",
    lead: "Tiny Memo durchläuft die abschließende Paketierung und mehrsprachige Prüfung für den Chrome Web Store.",
    liveSub: "Tiny Memo ist für Chrome und Chromium-Browser verfügbar.",
    liveCta: "Chrome Web Store öffnen",
    waitlistBadge: "Vorab-Warteliste",
    waitlistSub: "Hinterlasse deine E-Mail-Adresse für eine einmalige Benachrichtigung zum Start im Chrome Web Store.",
    waitlistPlaceholder: "du@beispiel.de",
    waitlistBtn: "Bei Start benachrichtigen",
    waitlistPromise: "Wird ausschließlich für eine einzige Start-E-Mail in deiner Sprache verwendet. Kein Newsletter, kein Tracking.",
    specTitle: "Erweiterungs-Specs",
    specs: [
      { k: "Architektur", v: "Chrome Manifest V3" },
      { k: "Auslöser", v: "Kontextmenü · Kürzel · Inline / Hover" },
      { k: "Exportformat", v: "Markdown-Liste (- Notiz)" },
      { k: "Optionales TTS", v: "Lokales HTTP (localhost:5020)" },
      { k: "Speicher & Konto", v: "chrome.storage.local · Kein Konto" },
    ],
  },
  faqHead: {
    eyebrow: "Fragen",
    title: "Häufige Fragen",
  },
  faq: [
    {
      q: "Lädt Tiny Memo meine gesammelten Textstellen auf einen Server hoch?",
      a: "Nein. Notizen, Einstellungen und Website-CSS-Regeln verbleiben ausschließlich in chrome.storage.local in deinem Browser. Nur wenn du optional die Sprachausgabe nutzt, kontaktiert die Erweiterung deinen eigenen lokalen Dienst unter http://localhost:5020.",
    },
    {
      q: "Was passiert beim Klick auf Kopieren & leeren?",
      a: "Tiny Memo formatiert alle gespeicherten Einträge als `- Text`-Markdown-Liste, kopiert sie in die Zwischenablage und leert anschließend die lokale Liste.",
    },
    {
      q: "Wofür sind die Website-Selektorregeln gedacht?",
      a: "Wenn die experimentellen Hover-Symbole aktiviert sind, steuern Domain- und CSS-Selektor-Paare, auf welchen Chat-Blöcken oder Absatztypen die Symbole erscheinen.",
    },
    {
      q: "Funktioniert Tiny Memo auch ohne lokalen TTS-Server?",
      a: "Ja. Textsammlung, Zeilenverbindung, Kontextmenü, Tastenkürzel und Markdown-Export laufen völlig eigenständig.",
    },
  ],
};
