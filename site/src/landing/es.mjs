export default {
  meta: {
    title: "Tiny Memo — Recopila fragmentos web en una lista Markdown limpia",
    description: "Tiny Memo es una extensión Chrome MV3 ligera para guardar texto seleccionado en una lista Markdown mediante menú contextual, atajo o botón flotante, con TTS local opcional.",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "Una extensión de Chrome discreta para reunir fragmentos seleccionados en cualquier web dentro de una lista Markdown — lista para copiar y vaciar en un clic.",
    entryHead: "Guarda la frase exacta, no toda la página web.",
    entryBody: "Captura citas con clic derecho, atajo de teclado o botón flotante sin crear cuentas ni subir datos a la nube.",
    ctaWaitlist: "Avísame al lanzar",
    ctaLive: "Instalar Tiny Memo",
    ctaSecondary: "Comparar con Web Clippers",
    metaItems: ["Chrome MV3", "Solo almacenamiento local", "10 idiomas de interfaz"],
    consoleTitle: "Popup · Cola Markdown",
    consoleBadge: "3 notas",
    sampleNotes: [
      "Cada fragmento se guarda como un elemento limpio de lista Markdown.",
      "Las selecciones multilínea se combinan en una línea por defecto.",
      "Copia como Markdown o usa Copiar y vaciar al instante.",
    ],
    dials: [
      { name: "Atajo", val: "Alt+Q / ⌃Q" },
      { name: "Unir líneas", val: "Activo por defecto" },
      { name: "TTS local", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "Flujo principal",
    title: "Pensado para extraer citas rápidas, no archivos pesados",
    lead: "Cada método de captura guarda directamente en chrome.storage.local y exporta listas Markdown limpias cuando las necesitas.",
    items: [
      { badge: "Menú", tone: "good", title: "Menú contextual con clic derecho", body: "Selecciona texto en cualquier página, haz clic derecho y elige Añadir a Tiny Memo." },
      { badge: "Atajo", tone: "", title: "Atajo de teclado configurable", body: "Captura al instante con Alt+Q (o MacCtrl+Q) y personaliza la combinación en Chrome." },
      { badge: "Flotante", tone: "sky", title: "Botones de selección y cursor", body: "Muestra Añadir a notas y Reproducir voz junto a la selección, además de iconos al pasar el cursor por regla CSS." },
      { badge: "Formato", tone: "good", title: "Fusión multilínea en una línea", body: "Convierte saltos de línea accidentales en una sola línea `- nota` ordenada, activable o desactivable." },
      { badge: "Voz", tone: "", title: "Reproducción TTS local opcional", body: "Conecta con tu servicio TTS local en localhost:5020 para elegir voz o leer automáticamente al seleccionar." },
      { badge: "Privacidad", tone: "warn", title: "Sin cuentas · 10 idiomas", body: "Notas y reglas CSS permanecen en el almacenamiento local del navegador. 10 idiomas con detección del sistema." },
    ],
  },
  deploy: {
    eyebrow: "Estado de lanzamiento",
    title: "Próximamente en Chrome Web Store",
    lead: "Tiny Memo está completando el empaquetado para Chrome Web Store y la revisión de los 10 idiomas.",
    liveSub: "Tiny Memo ya está disponible para Chrome y navegadores Chromium.",
    liveCta: "Abrir Chrome Web Store",
    waitlistBadge: "Lista de espera",
    waitlistSub: "Deja tu correo para recibir un único aviso el día que Tiny Memo se publique en Chrome Web Store.",
    waitlistPlaceholder: "tu@ejemplo.com",
    waitlistBtn: "Avísame al lanzar",
    waitlistPromise: "Se usará únicamente para enviarte un correo de lanzamiento en tu idioma. Sin boletines ni rastreo.",
    specTitle: "Especificaciones",
    specs: [
      { k: "Arquitectura", v: "Chrome Manifest V3" },
      { k: "Disparadores", v: "Menú contextual · Atajo · Flotante / Cursor" },
      { k: "Formato", v: "Lista Markdown (- nota)" },
      { k: "TTS opcional", v: "HTTP local (localhost:5020)" },
      { k: "Almacenamiento", v: "chrome.storage.local · Cero cuentas" },
    ],
  },
  faqHead: {
    eyebrow: "Preguntas",
    title: "Preguntas frecuentes",
  },
  faq: [
    {
      q: "¿Tiny Memo sube mis notas a algún servidor en la nube?",
      a: "No. Las notas recopiladas, ajustes y reglas CSS por sitio se guardan solo en chrome.storage.local. La única petición opcional apunta a tu servidor local http://localhost:5020 si usas TTS.",
    },
    {
      q: "¿Qué hace el botón Copiar y vaciar?",
      a: "Da formato de lista Markdown (`- nota`) a todas las notas, las copia al portapapeles y vacía la lista local para tu siguiente sesión.",
    },
    {
      q: "¿Para qué sirven las reglas de selector por sitio?",
      a: "Cuando activas los iconos experimentales al pasar el cursor, estas reglas de dominio + selector CSS limitan los iconos a los bloques o párrafos que indiques.",
    },
    {
      q: "¿Puedo usar Tiny Memo sin un servidor TTS local?",
      a: "Sí. La captura de texto, fusión multilínea, menú contextual, atajo y exportación Markdown funcionan de forma totalmente independiente.",
    },
  ],
};
