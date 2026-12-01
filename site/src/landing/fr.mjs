export default {
  meta: {
    title: "Tiny Memo — Collectez vos extraits web en liste Markdown",
    description: "Tiny Memo est une extension Chrome MV3 légère qui enregistre vos sélections web dans une liste Markdown via menu contextuel, raccourci ou bouton flottant, avec TTS local en option.",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "Une extension Chrome sobre pour rassembler des extraits de texte sur le web dans une liste Markdown — prête à copier et vider en un clic.",
    entryHead: "Capturez la phrase utile, pas toute la page web.",
    entryBody: "Enregistrez des citations par clic droit, raccourci clavier ou bouton flottant, sans créer de compte ni synchroniser vers un cloud.",
    ctaWaitlist: "Être prévenu au lancement",
    ctaLive: "Installer Tiny Memo",
    ctaSecondary: "Comparer aux Web Clippers",
    metaItems: ["Chrome MV3", "Stockage local uniquement", "10 langues d’interface"],
    consoleTitle: "Popup · File Markdown",
    consoleBadge: "3 notes",
    sampleNotes: [
      "Chaque extrait devient une puce Markdown propre.",
      "Les sélections multilignes sont fusionnées sur une ligne par défaut.",
      "Copiez en Markdown ou copiez et videz en un geste.",
    ],
    dials: [
      { name: "Raccourci", val: "Alt+Q / ⌃Q" },
      { name: "Fusion lignes", val: "Activée" },
      { name: "TTS local", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "Flux essentiel",
    title: "Pensé pour la prise de notes rapide, pas l’archivage lourd",
    lead: "Chaque capture écrit directement dans chrome.storage.local et exporte une liste Markdown nette à la demande.",
    items: [
      { badge: "Menu", tone: "good", title: "Menu contextuel clic droit", body: "Sélectionnez un passage, faites un clic droit et choisissez Ajouter à Tiny Memo." },
      { badge: "Raccourci", tone: "", title: "Raccourci clavier configurable", body: "Déclenchez la capture avec Alt+Q (ou MacCtrl+Q) et personnalisez la touche dans Chrome." },
      { badge: "Flottant", tone: "sky", title: "Boutons de sélection et survol", body: "Affichez Ajouter à la note et Lire la voix près de la sélection, plus des icônes au survol par règle CSS." },
      { badge: "Format", tone: "good", title: "Fusion multiligne en une ligne", body: "Supprime les sauts de ligne superflus pour produire une ligne `- extrait` nette, désactivable à tout moment." },
      { badge: "Voix", tone: "", title: "Lecture TTS locale en option", body: "Connectez un serveur TTS local sur localhost:5020 pour choisir la voix ou activer la lecture automatique." },
      { badge: "Privé", tone: "warn", title: "Zéro compte · 10 langues", body: "Toutes les notes et règles CSS restent en local dans le navigateur. 10 langues avec détection système." },
    ],
  },
  deploy: {
    eyebrow: "État de sortie",
    title: "Bientôt sur le Chrome Web Store",
    lead: "Tiny Memo finalise l’empaquetage Chrome Web Store et la vérification des 10 langues.",
    liveSub: "Tiny Memo est disponible pour Chrome et les navigateurs Chromium.",
    liveCta: "Ouvrir le Chrome Web Store",
    waitlistBadge: "Liste d’attente",
    waitlistSub: "Laissez votre e-mail pour recevoir une unique notification lors de la publication sur le Chrome Web Store.",
    waitlistPlaceholder: "vous@exemple.fr",
    waitlistBtn: "Me prévenir au lancement",
    waitlistPromise: "Utilisé uniquement pour un seul e-mail d’annonce dans votre langue. Aucune newsletter ni suivi.",
    specTitle: "Spécifications",
    specs: [
      { k: "Manifest", v: "Chrome Manifest V3" },
      { k: "Déclencheurs", v: "Menu contextuel · Raccourci · Flottant / Survol" },
      { k: "Format d’export", v: "Liste Markdown (- note)" },
      { k: "TTS optionnel", v: "HTTP local (localhost:5020)" },
      { k: "Stockage & compte", v: "chrome.storage.local · Zéro compte" },
    ],
  },
  faqHead: {
    eyebrow: "Questions",
    title: "Questions fréquentes",
  },
  faq: [
    {
      q: "Tiny Memo envoie-t-il mes notes vers un serveur distant ?",
      a: "Non. Les notes, réglages et règles CSS par site restent strictement dans chrome.storage.local. Le seul appel réseau optionnel vise votre serveur local http://localhost:5020 lors de l’usage TTS.",
    },
    {
      q: "Que fait le bouton Copier et vider ?",
      a: "Il formate toutes vos notes en liste Markdown (`- note`), les copie dans le presse-papiers système, puis vide la file locale.",
    },
    {
      q: "À quoi servent les règles de sélecteur par site ?",
      a: "Lorsque les icônes au survol sont activées, ces paires domaine + sélecteur CSS limitent l’affichage aux blocs de discussion ou paragraphes souhaités.",
    },
    {
      q: "Puis-je utiliser Tiny Memo sans serveur TTS local ?",
      a: "Oui. La capture de texte, la fusion multiligne, les raccourcis et l’export Markdown fonctionnent entièrement sans TTS.",
    },
  ],
};
