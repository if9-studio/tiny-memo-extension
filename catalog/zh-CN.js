// Generated from Locales/zh-CN.json by scripts/sync-locales.mjs.
globalThis.__TINY_MEMO_CATALOG__["zh-CN"] = {
  "manifest": {
    "extName": "Tiny Memo",
    "extDescription": "快速收集网页选中的文本片段到整洁的 Markdown 列表，支持可选本地 TTS 朗读。",
    "actionDefaultTitle": "Tiny Memo",
    "commandAddSelection": "将选中内容添加到 Tiny Memo"
  },
  "common": {
    "appName": "Tiny Memo",
    "languageLabel": "语言",
    "languageAria": "界面语言",
    "languageSystem": "跟随系统",
    "save": "保存",
    "cancel": "取消",
    "delete": "删除",
    "close": "关闭",
    "madeByIf9": "由 if9 出品"
  },
  "popup": {
    "title": "Tiny Memo",
    "notesHeading": "已收集的笔记",
    "notesCount": "{count} 条",
    "notesPlaceholder": "在任意网页选中文本后，可通过右键菜单、快捷键或悬浮按钮快速收录。",
    "mergeMultiline": "将多行选中文本合并为单行",
    "settingsHeading": "设置",
    "ttsVoiceLabel": "TTS 语音",
    "ttsLoading": "正在加载语音列表…",
    "ttsUnavailable": "本地 TTS 服务未连接",
    "autoTtsLabel": "自动朗读选中的文本",
    "hoverButtonsLabel": "鼠标悬停时显示行内按钮（实验性）",
    "siteConfigHeading": "网站元素选择器规则",
    "addSiteConfig": "添加规则",
    "getCurrentSite": "获取当前网站",
    "siteConfigEmpty": "暂无规则，点击「添加规则」即可指定目标元素。",
    "deleteSiteConfigTitle": "删除规则",
    "copyMarkdown": "复制为 Markdown",
    "copiedMarkdown": "已复制",
    "copyAndClear": "复制并清空",
    "noNotesToCopy": "没有笔记可以复制。",
    "noNotesToOperate": "没有笔记可以操作。",
    "copyFailed": "复制笔记失败。",
    "copyClipboardError": "写入剪贴板失败，请检查浏览器权限。",
    "clearSuccess": "笔记已复制并清空。",
    "clearError": "清空笔记时发生错误。",
    "actionError": "操作失败，请重试。",
    "loadNotesError": "加载笔记出错。",
    "websiteLink": "官网",
    "openWebsiteTitle": "访问 Tiny Memo 官网"
  },
  "siteConfigModal": {
    "title": "添加网站元素规则",
    "domainLabel": "网站域名",
    "domainPlaceholder": "例如：example.com",
    "selectorLabel": "CSS 选择器",
    "selectorPlaceholder": "例如：.article-content p",
    "domainRequired": "请输入网站域名。",
    "selectorRequired": "请输入 CSS 选择器。",
    "alreadyExists": "该规则已存在。",
    "currentSiteError": "无法获取当前标签页的域名。"
  },
  "ttsLang": {
    "zh": "中文",
    "en": "英语",
    "ja": "日语",
    "ko": "韩语",
    "fr": "法语",
    "de": "德语",
    "es": "西班牙语"
  },
  "contextMenu": {
    "addSelection": "添加到 Tiny Memo"
  },
  "background": {
    "notesCleared": "笔记已清空。",
    "noNotesToClear": "没有笔记可以清空。",
    "clearNotesError": "清空笔记时出错。",
    "ttsRequestFailed": "TTS 请求失败（{status}）",
    "ttsServiceError": "TTS 服务返回错误",
    "fetchVoicesFailed": "获取语音列表失败（{status}）",
    "storageFull": "存储空间已满，请复制并清理一些便签后重试。",
    "saveNoteError": "保存便签失败，请重试。"
  },
  "notification": {
    "noteAdded": "记录 +1 · 当前共 {count} 条",
    "copyAndClear": "复制并清空",
    "fetchNotesError": "获取笔记以复制时出错。",
    "copyFailed": "复制笔记到剪贴板失败。",
    "noNotesToCopy": "没有笔记可以复制。",
    "clearSuccess": "笔记已复制并清空。",
    "clearFailedComm": "清空笔记失败（通信错误）。",
    "clearFailed": "清空笔记时发生错误。",
    "buttonActionError": "处理操作时出错。",
    "ttsPlayFailed": "播放 TTS 语音失败。"
  },
  "inline": {
    "addToMemo": "添加到笔记",
    "playVoice": "播放语音",
    "runtimeUnavailable": "扩展环境已失效，请刷新页面后重试。",
    "addNoteFailed": "添加笔记失败：{error}",
    "addNoteError": "添加笔记出错：{error}",
    "ttsRequestFailed": "TTS 请求失败：{error}",
    "ttsGenerateFailed": "TTS 生成失败：{error}",
    "ttsUnknownError": "未知错误",
    "ttsRequestError": "TTS 请求出错：{error}",
    "audioPlayFailed": "音频播放失败。"
  }
};
