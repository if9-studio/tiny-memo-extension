// Comparison content for European locales.
export const COMPARE_WEST = {
  de: {
    title: "Tiny Memo vs. klassische Web Clipper",
    description: "Sachlicher Vergleich zwischen Tiny Memo und Web-Clippern wie Notion, Evernote oder Obsidian Web Clipper: Snippet-Tempo, Kontopflicht, lokaler Speicher und Markdown-Export.",
    lede: "Klassische Web Clipper archivieren ganze Artikel samt Bildern in Cloud-Workspaces oder lokale Vaults. Tiny Memo geht bewusst einen kleineren Weg: schnelle Zitate als Markdown-Liste zum Mitnehmen.",
    whoHead: "Welches Werkzeug passt zu dir",
    whoList: [
      { who: "Einen Vollseiten-Clipper wählen", fit: "wenn du ganze Artikel, Layouts, Bilder und Metadaten dauerhaft in ein Notizbuch oder einen Vault sichern möchtest." },
      { who: "Tiny Memo wählen", fit: "wenn du über mehrere Tabs hinweg kurze Zitate ohne Login sammeln, Zeilenumbrüche bereinigen und saubere `- Notiz`-Zeilen in jeden Editor einfügen willst." },
    ],
    tableHead: { feature: "Kriterium", tinyMemo: "Tiny Memo", cloudClipper: "Cloud-Web-Clipper", vaultClipper: "Vault-Web-Clipper" },
    rows: [
      { f: "Hauptfokus", tinyMemo: "Kurze Text-Snippets in einer Markdown-Liste", cloudClipper: "Ganze Seiten, Lesezeichen & Medien", vaultClipper: "Vollständige Artikel als lokale Markdown-Dateien" },
      { f: "Kontopflicht", tinyMemo: "Kein Konto nötig", cloudClipper: "Workspace-Login erforderlich", vaultClipper: "Vault- bzw. Sync-Einrichtung nötig" },
      { f: "Mehrzeilen-Bereinigung", tinyMemo: "Automatisch einzeilig verbinden (umschaltbar)", cloudClipper: "Behält originale Seitenblöcke", vaultClipper: "Behält vollständige Absatzstruktur" },
      { f: "Export-Ablauf", tinyMemo: "Ein-Klick Markdown kopieren / kopieren & leeren", cloudClipper: "Speicherung in Cloud-Datenbank", vaultClipper: "Schreibt direkt in den Vault-Ordner" },
      { f: "Lokales TTS", tinyMemo: "Integrierter localhost:5020-Hook (optional)", cloudClipper: "Nicht enthalten", vaultClipper: "Nicht enthalten" },
      { f: "Tracking-SDKs", tinyMemo: "Null Drittanbieter-Analyse", cloudClipper: "Übliche Dienst-Telemetrie", vaultClipper: "Abhängig von Host-App & Plugins" },
    ],
    faq: [
      {
        q: "Ersetzt Tiny Memo einen Vollseiten-Web-Clipper?",
        a: "Nein. Tiny Memo speichert bewusst nur markierte Textausschnitte als flache Markdown-Liste. Für komplette HTML-Schnappschüsse oder Bilder eignet sich weiterhin ein vollwertiger Archiv-Clipper.",
      },
      {
        q: "Wohin gelangen die kopierten Markdown-Notizen?",
        a: "Über die Zwischenablage als `- Notiz`-Einträge direkt in Obsidian, Notion, Apple Notizen, GitHub oder jeden reinen Texteditor.",
      },
    ],
  },
  fr: {
    title: "Tiny Memo face aux Web Clippers complets",
    description: "Comparatif objectif entre Tiny Memo et les Web Clippers complets (Notion, Evernote, Obsidian) : rapidité par extrait, compte requis, stockage local et export Markdown.",
    lede: "Les Web Clippers complets excellent pour archiver des articles entiers dans un espace cloud ou un coffre local. Tiny Memo reste volontairement minimal : collecter vite de courts extraits en liste Markdown.",
    whoHead: "Choisir selon votre besoin",
    whoList: [
      { who: "Choisir un Web Clipper complet", fit: "si vous archivez des articles entiers avec mise en page, images et métadonnées dans une base ou un coffre structuré." },
      { who: "Choisir Tiny Memo", fit: "si vous collectez de brèves citations sur plusieurs onglets sans connexion, fusionnez les retours à la ligne et collez des puces `- note` partout." },
    ],
    tableHead: { feature: "Critère", tinyMemo: "Tiny Memo", cloudClipper: "Web Clippers cloud", vaultClipper: "Web Clippers coffre" },
    rows: [
      { f: "Usage principal", tinyMemo: "Extraits courts en file Markdown", cloudClipper: "Pages entières, favoris & médias", vaultClipper: "Articles entiers en fichiers Markdown locaux" },
      { f: "Compte requis", tinyMemo: "Aucun compte", cloudClipper: "Connexion à l’espace requise", vaultClipper: "Configuration de coffre ou synchro requise" },
      { f: "Nettoyage multiligne", tinyMemo: "Fusion en une ligne (activable/désactivable)", cloudClipper: "Conserve les blocs d’origine", vaultClipper: "Conserve la structure complète" },
      { f: "Flux d’export", tinyMemo: "Copier en Markdown ou Copier et vider en 1 clic", cloudClipper: "Enregistré dans une base cloud", vaultClipper: "Écrit dans le dossier du coffre" },
      { f: "TTS local optionnel", tinyMemo: "Connexion intégrée vers localhost:5020", cloudClipper: "Non inclus", vaultClipper: "Non inclus" },
      { f: "Suivi & télémétrie", tinyMemo: "Aucun SDK de suivi tiers", cloudClipper: "Télémétrie cloud standard", vaultClipper: "Selon l’app hôte et les extensions" },
    ],
    faq: [
      {
        q: "Tiny Memo remplace-t-il un Web Clipper pour archiver une page entière ?",
        a: "Non. Tiny Memo ne capture volontairement que vos sélections de texte dans une liste Markdown simple. Pour sauvegarder une page HTML complète avec images, gardez un clipper d’archive dédié.",
      },
      {
        q: "Où puis-je coller les extraits copiés ?",
        a: "Les lignes `- extrait` sont placées dans le presse-papiers et prêtes pour Obsidian, Notion, Apple Notes, GitHub ou tout éditeur de texte.",
      },
    ],
  },
  es: {
    title: "Tiny Memo frente a Web Clippers completos",
    description: "Comparativa objetiva entre Tiny Memo y Web Clippers completos como Notion, Evernote u Obsidian: rapidez por fragmento, cuentas, almacenamiento local y exportación Markdown.",
    lede: "Los Web Clippers completos destacan al archivar artículos enteros con imágenes en la nube o bóvedas locales. Tiny Memo elige un camino más ligero: reunir citas breves en una lista Markdown temporal.",
    whoHead: "Cuál elegir según tu flujo",
    whoList: [
      { who: "Elige un Web Clipper completo", fit: "si necesitas archivar páginas enteras, diseño HTML, imágenes y metadatos dentro de una base de notas o bóveda." },
      { who: "Elige Tiny Memo", fit: "si buscas capturar citas cortas entre pestañas sin iniciar sesión, limpiar saltos de línea y pegar listas `- nota` en cualquier editor." },
    ],
    tableHead: { feature: "Criterio", tinyMemo: "Tiny Memo", cloudClipper: "Web Clippers en la nube", vaultClipper: "Web Clippers de bóveda" },
    rows: [
      { f: "Enfoque principal", tinyMemo: "Fragmentos cortos en cola Markdown", cloudClipper: "Páginas completas, marcadores y medios", vaultClipper: "Artículos completos en archivos Markdown locales" },
      { f: "Requisito de cuenta", tinyMemo: "Sin cuenta", cloudClipper: "Requiere inicio de sesión", vaultClipper: "Requiere configurar bóveda o sincronización" },
      { f: "Limpieza multilínea", tinyMemo: "Fusión en una sola línea (configurable)", cloudClipper: "Mantiene bloques originales", vaultClipper: "Mantiene estructura completa" },
      { f: "Flujo de exportación", tinyMemo: "Copiar como Markdown o Copiar y vaciar en 1 clic", cloudClipper: "Guardado en base de datos en la nube", vaultClipper: "Escrito en la carpeta de la bóveda" },
      { f: "TTS local opcional", tinyMemo: "Conexión integrada a localhost:5020", cloudClipper: "No incluido", vaultClipper: "No incluido" },
      { f: "Rastreo y telemetría", tinyMemo: "Cero SDKs de seguimiento", cloudClipper: "Telemetría estándar del servicio", vaultClipper: "Depende de la app y complementos" },
    ],
    faq: [
      {
        q: "¿Tiny Memo sustituye a un Web Clipper para guardar páginas completas?",
        a: "No. Tiny Memo captura intencionadamente solo el texto seleccionado en una lista Markdown plana. Para instantáneas HTML completas o imágenes, usa un archivador dedicado.",
      },
      {
        q: "¿Dónde puedo pegar el Markdown copiado?",
        a: "Las líneas `- nota` van directo al portapapeles para pegarlas en Obsidian, Notion, Notas, GitHub o cualquier editor de texto plano.",
      },
    ],
  },
  "pt-BR": {
    title: "Tiny Memo vs Web Clippers completos",
    description: "Comparativo objetivo entre o Tiny Memo e clippers de página inteira como Notion, Evernote e Obsidian Web Clipper: agilidade na captura de trechos, contas, armazenamento local e exportação em Markdown.",
    lede: "Web clippers completos são ótimos para arquivar artigos inteiros com imagens na nuvem ou em cofres locais. O Tiny Memo segue um caminho deliberadamente enxuto: capturar frases curtas rapidamente em uma lista Markdown temporária.",
    whoHead: "Escolhendo a ferramenta certa",
    whoList: [
      { who: "Escolha um Web Clipper completo (Notion / Evernote / Obsidian)", fit: "se você quer salvar artigos inteiros, layouts HTML completos, favoritos e metadados diretamente em um caderno estruturado ou cofre." },
      { who: "Escolha o Tiny Memo", fit: "se você quer coletar citações curtas em várias abas sem fazer login, mesclar trechos de várias linhas em uma só e colar listas `- item` em Markdown em qualquer editor." },
    ],
    tableHead: { feature: "Capacidade", tinyMemo: "Tiny Memo", cloudClipper: "Web Clippers na nuvem", vaultClipper: "Web Clippers de cofre" },
    rows: [
      { f: "Foco principal", tinyMemo: "Trechos curtos em uma fila Markdown", cloudClipper: "Páginas inteiras, favoritos e mídia rica", vaultClipper: "Artigos completos em arquivos Markdown locais" },
      { f: "Exigência de conta", tinyMemo: "Zero contas exigidas", cloudClipper: "Login no workspace obrigatório", vaultClipper: "Requer configuração de cofre ou sincronização" },
      { f: "Limpeza de múltiplas linhas", tinyMemo: "Mesclagem automática em uma linha (alternável)", cloudClipper: "Preserva os blocos originais da página", vaultClipper: "Preserva a estrutura completa de parágrafos" },
      { f: "Fluxo de exportação", tinyMemo: "Copiar como Markdown ou Copiar e limpar em 1 clique", cloudClipper: "Salvo em banco de dados proprietário na nuvem", vaultClipper: "Gravado na pasta configurada do cofre Obsidian" },
      { f: "TTS local opcional", tinyMemo: "Integração nativa para TTS em localhost:5020", cloudClipper: "Não incluído", vaultClipper: "Não incluído" },
      { f: "Rastreamento e telemetria", tinyMemo: "Zero SDKs de análise de terceiros", cloudClipper: "Telemetria padrão do serviço na nuvem", vaultClipper: "Depende do aplicativo host e plugins" },
    ],
    faq: [
      {
        q: "O Tiny Memo substitui um Web Clipper para arquivar páginas inteiras?",
        a: "Não. O Tiny Memo salva intencionalmente apenas os trechos de texto selecionados em uma lista Markdown simples. Para capturas completas de HTML ou arquivamento de imagens, combine-o com um clipper dedicado.",
      },
      {
        q: "Para onde vão os trechos em Markdown copiados?",
        a: "Clicar em Copiar como Markdown ou Copiar e limpar coloca as linhas `- trecho` diretamente na área de transferência para colar no Obsidian, Notion, Apple Notas, GitHub ou qualquer editor de texto puro.",
      },
    ],
  },
  ru: {
    title: "Tiny Memo против полноценных веб-клипперов",
    description: "Объективное сравнение Tiny Memo с клипперами целых страниц вроде Notion, Evernote и Obsidian Web Clipper: скорость сбора фрагментов, учётные записи, локальное хранение и экспорт в Markdown.",
    lede: "Полноценные веб-клипперы отлично подходят для архивирования целых статей с изображениями в облако или локальное хранилище. Tiny Memo намеренно решает более узкую задачу: быстрый сбор коротких цитат во временный список Markdown.",
    whoHead: "Какой инструмент подойдёт вам",
    whoList: [
      { who: "Выбирайте полноценный веб-клиппер (Notion / Evernote / Obsidian)", fit: "если нужно сохранять целые статьи, сложную HTML-разметку, закладки и метаданные в структурированную базу или хранилище." },
      { who: "Выбирайте Tiny Memo", fit: "если хочется быстро собирать короткие цитаты с разных вкладок без авторизации, объединять многострочные фрагменты в одну строку и вставлять список `- пункт` в любой редактор." },
    ],
    tableHead: { feature: "Параметр", tinyMemo: "Tiny Memo", cloudClipper: "Облачные клипперы", vaultClipper: "Клипперы для хранилищ" },
    rows: [
      { f: "Основная задача", tinyMemo: "Короткие текстовые фрагменты в очереди Markdown", cloudClipper: "Целые страницы, закладки и медиафайлы", vaultClipper: "Полные статьи в виде локальных Markdown-файлов" },
      { f: "Учётная запись", tinyMemo: "Не требуется", cloudClipper: "Нужен вход в облачный аккаунт", vaultClipper: "Нужна настройка хранилища или синхронизации" },
      { f: "Обработка переносов строк", tinyMemo: "Автообъединение в одну строку (отключаемо)", cloudClipper: "Сохраняет исходные блоки страницы", vaultClipper: "Сохраняет полную структуру абзацев" },
      { f: "Экспорт", tinyMemo: "Копировать как Markdown или Копировать и очистить в 1 клик", cloudClipper: "Сохранение в закрытую облачную базу", vaultClipper: "Запись в указанную папку хранилища" },
      { f: "Локальный TTS", tinyMemo: "Встроенное подключение к localhost:5020 (опционально)", cloudClipper: "Отсутствует", vaultClipper: "Отсутствует" },
      { f: "Аналитика и трекинг", tinyMemo: "Ноль сторонних SDK отслеживания", cloudClipper: "Стандартная телеметрия облачного сервиса", vaultClipper: "Зависит от основного приложения и плагинов" },
    ],
    faq: [
      {
        q: "Может ли Tiny Memo заменить веб-клиппер для сохранения целых страниц?",
        a: "Нет. Tiny Memo намеренно сохраняет только выделенные текстовые фрагменты в плоский список Markdown. Для полных HTML-снимков и архивов изображений используйте специализированный клиппер.",
      },
      {
        q: "Куда можно вставить скопированный Markdown?",
        a: "Строки формата `- заметка` попадают прямо в буфер обмена — их можно сразу вставить в Obsidian, Notion, Apple Notes, GitHub или любой текстовый редактор.",
      },
    ],
  },
};
