// Generated from Locales/ru.json by scripts/sync-locales.mjs.
globalThis.__TINY_MEMO_CATALOG__["ru"] = {
  "manifest": {
    "extName": "Tiny Memo",
    "extDescription": "Собирайте выделенные фрагменты текста на веб-страницах в аккуратный список Markdown с опциональным локальным TTS.",
    "actionDefaultTitle": "Tiny Memo",
    "commandAddSelection": "Добавить выделенный текст в Tiny Memo"
  },
  "common": {
    "appName": "Tiny Memo",
    "languageLabel": "Язык",
    "languageAria": "Язык интерфейса",
    "languageSystem": "Как в системе",
    "save": "Сохранить",
    "cancel": "Отмена",
    "delete": "Удалить",
    "close": "Закрыть",
    "madeByIf9": "Сделано в if9"
  },
  "popup": {
    "title": "Tiny Memo",
    "notesHeading": "Собранные заметки",
    "notesCount": "Заметок: {count}",
    "notesCountOne": "{count} заметка",
    "notesPlaceholder": "Выделите текст на любой странице и добавьте его через контекстное меню, горячую клавишу или встроенную кнопку.",
    "mergeMultiline": "Объединять многострочное выделение в одну строку",
    "settingsHeading": "Настройки",
    "ttsVoiceLabel": "Голос TTS",
    "ttsLoading": "Загрузка голосов…",
    "ttsUnavailable": "Локальный сервис TTS недоступен",
    "autoTtsLabel": "Автоматически озвучивать выделенный текст",
    "hoverButtonsLabel": "Показывать встроенные значки при наведении (экспериментально)",
    "siteConfigHeading": "Правила CSS-селекторов по сайтам",
    "addSiteConfig": "Добавить правило",
    "getCurrentSite": "Текущий сайт",
    "siteConfigEmpty": "Правил пока нет. Нажмите «Добавить правило», чтобы указать нужные элементы.",
    "deleteSiteConfigTitle": "Удалить правило",
    "copyMarkdown": "Копировать как Markdown",
    "copiedMarkdown": "Скопировано!",
    "copyAndClear": "Копировать и очистить",
    "noNotesToCopy": "Нет заметок для копирования.",
    "noNotesToOperate": "Нет заметок для копирования и очистки.",
    "copyFailed": "Не удалось скопировать заметки.",
    "copyClipboardError": "Не удалось записать в буфер обмена. Проверьте разрешения браузера.",
    "clearSuccess": "Заметки скопированы и очищены.",
    "clearError": "Не удалось очистить заметки.",
    "actionError": "Сбой операции. Повторите попытку.",
    "loadNotesError": "Не удалось загрузить заметки.",
    "websiteLink": "Веб-сайт",
    "openWebsiteTitle": "Открыть сайт Tiny Memo"
  },
  "siteConfigModal": {
    "title": "Добавить правило селектора сайта",
    "domainLabel": "Домен",
    "domainPlaceholder": "напр. example.com",
    "selectorLabel": "CSS-селектор",
    "selectorPlaceholder": "напр. .article-content p",
    "domainRequired": "Укажите домен.",
    "selectorRequired": "Укажите CSS-селектор.",
    "alreadyExists": "Такое правило уже существует.",
    "currentSiteError": "Не удалось определить домен текущей вкладки."
  },
  "ttsLang": {
    "zh": "Китайский",
    "en": "Английский",
    "ja": "Японский",
    "ko": "Корейский",
    "fr": "Французский",
    "de": "Немецкий",
    "es": "Испанский"
  },
  "contextMenu": {
    "addSelection": "Добавить в Tiny Memo"
  },
  "background": {
    "notesCleared": "Заметки очищены.",
    "noNotesToClear": "Нет заметок для очистки.",
    "clearNotesError": "Ошибка при очистке заметок.",
    "ttsRequestFailed": "Ошибка запроса TTS ({status})",
    "ttsServiceError": "Сервис TTS вернул ошибку",
    "fetchVoicesFailed": "Не удалось получить список голосов TTS ({status})",
    "storageFull": "Хранилище заполнено. Скопируйте и очистите несколько заметок и повторите попытку.",
    "saveNoteError": "Не удалось сохранить заметку. Повторите попытку."
  },
  "notification": {
    "noteAdded": "+1 сохранено · заметок: {count}",
    "noteAddedOne": "+1 сохранено · {count} заметка",
    "copyAndClear": "Копировать и очистить",
    "fetchNotesError": "Не удалось загрузить заметки для копирования.",
    "copyFailed": "Не удалось скопировать заметки в буфер обмена.",
    "noNotesToCopy": "Нет заметок для копирования.",
    "clearSuccess": "Заметки скопированы и очищены.",
    "clearFailedComm": "Не удалось очистить заметки (ошибка связи).",
    "clearFailed": "Ошибка при очистке заметок.",
    "buttonActionError": "Не удалось выполнить действие.",
    "ttsPlayFailed": "Не удалось воспроизвести аудио TTS."
  },
  "inline": {
    "addToMemo": "Добавить в заметки",
    "playVoice": "Озвучить",
    "runtimeUnavailable": "Контекст расширения недействителен. Обновите страницу.",
    "addNoteFailed": "Не удалось добавить заметку: {error}",
    "addNoteError": "Ошибка добавления заметки: {error}",
    "ttsRequestFailed": "Ошибка запроса TTS: {error}",
    "ttsGenerateFailed": "Ошибка генерации TTS: {error}",
    "ttsUnknownError": "Неизвестная ошибка",
    "ttsRequestError": "Ошибка TTS: {error}",
    "audioPlayFailed": "Не удалось воспроизвести аудио."
  }
};
