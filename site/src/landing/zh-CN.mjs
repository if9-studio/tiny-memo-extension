export default {
  meta: {
    title: "Tiny Memo — 将网页选中文本快速收集为整洁 Markdown 列表",
    description: "Tiny Memo 是一款轻量 Chrome MV3 浏览器扩展，支持通过右键菜单、快捷键与行内按钮收集网页片段到 Markdown 列表，并提供可选本地 TTS 朗读。",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "一款克制轻巧的 Chrome 扩展：把浏览网页时选中的句子顺手收进列表，一键复制为 Markdown 并清空。",
    entryHead: "只收需要的那几句话，不搬运整张网页。",
    entryBody: "无需注册账号或连接云端数据库，通过右键菜单、快捷键或选区按钮随手记下，随时导出为干净的 Markdown 列表。",
    ctaWaitlist: "上线通知我",
    ctaLive: "安装 Tiny Memo",
    ctaSecondary: "对比全能网页剪藏",
    metaItems: ["Chrome MV3", "仅本地存储", "10 语界面"],
    consoleTitle: "弹窗 · Markdown 暂存列表",
    consoleBadge: "3 条笔记",
    sampleNotes: [
      "每条摘录都会整理成干净的 Markdown 无序列表。",
      "默认将多行选区合并为单行，排版不再零碎。",
      "支持一键「复制为 Markdown」或「复制并清空」。",
    ],
    dials: [
      { name: "快捷键", val: "Alt+Q / ⌃Q" },
      { name: "多行合并", val: "默认开启" },
      { name: "本地 TTS", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "核心流程",
    title: "专注片段摘录，而不是重型收藏库",
    lead: "每一次收录都直接写入浏览器本地 chrome.storage.local，需要时立刻以标准 Markdown 列表带走。",
    items: [
      { badge: "菜单", tone: "good", title: "右键菜单快速收录", body: "在任意网页选中文本后右键，点击「添加到 Tiny Memo」即可立刻追加到笔记列表。" },
      { badge: "快捷键", tone: "", title: "可自定义键盘快捷键", body: "按下默认 Alt+Q（Mac 为 MacCtrl+Q）即时收录，也可在 Chrome 快捷键设置中自由修改。" },
      { badge: "行内", tone: "sky", title: "选区浮动与悬停按钮", body: "选中文本时在旁侧显示「添加到笔记」与「播放语音」，并支持按域名规则开启悬停图标。" },
      { badge: "排版", tone: "good", title: "多行文本合并为单行", body: "自动将跨行选区整理成紧致的一行 `- 内容`，可在弹窗设置中随时开启或关闭。" },
      { badge: "朗读", tone: "", title: "可选本地 TTS 语音服务", body: "仅连接本机运行的 localhost:5020 TTS 服务，支持多语种发音人与选中自动朗读。" },
      { badge: "隐私", tone: "warn", title: "零账号体系 · 10 语界面", body: "所有笔记与站点 CSS 规则均留在本地存储，支持 10 种界面语言切换与跟随系统语言。" },
    ],
  },
  deploy: {
    eyebrow: "发布状态",
    title: "即将上架 Chrome 应用商店",
    lead: "Tiny Memo 正在完成 Chrome 应用商店打包规范与 10 语最终核验。",
    liveSub: "Tiny Memo 已开放下载，支持 Chrome 与 Chromium 内核浏览器。",
    liveCta: "前往 Chrome 应用商店",
    waitlistBadge: "预热候补名单",
    waitlistSub: "留下邮箱，Tiny Memo 正式上架 Chrome 应用商店当天我们会给你发一封提醒邮件。",
    waitlistPlaceholder: "you@example.com",
    waitlistBtn: "上线通知我",
    waitlistPromise: "仅用于在正式发布当天发送一封对应语言的通知邮件，绝无新闻订阅或广告打扰。",
    specTitle: "扩展规格",
    specs: [
      { k: "规范架构", v: "Chrome Manifest V3" },
      { k: "收集触发", v: "右键菜单 · 快捷键 · 行内/悬停按钮" },
      { k: "导出格式", v: "Markdown 列表（- 笔记）" },
      { k: "可选朗读", v: "本地 HTTP（localhost:5020）" },
      { k: "存储与账号", v: "chrome.storage.local · 零账号" },
    ],
  },
  faqHead: {
    eyebrow: "常见问题",
    title: "常见问题解答",
  },
  faq: [
    {
      q: "Tiny Memo 会把收集的笔记上传到云端服务器吗？",
      a: "不会。所有笔记内容、偏好设置与网站选择器规则都只保存在浏览器本地的 chrome.storage.local 中。仅当你主动使用朗读功能时，扩展才会请求你本机运行的 http://localhost:5020 接口。",
    },
    {
      q: "点击「复制并清空」会发生什么？",
      a: "扩展会将当前所有笔记格式化为 `- 笔记内容` 的 Markdown 列表写入系统剪贴板，随后清空本地暂存列表，方便你开始下一轮收集。",
    },
    {
      q: "「网站元素选择器规则」有什么作用？",
      a: "开启实验性的悬停行内图标后，你可以为特定域名添加 CSS 选择器规则（支持一键填入当前标签页域名），让悬停图标只出现在对话条目或正文段落上。",
    },
    {
      q: "不运行本地 TTS 服务也能正常使用吗？",
      a: "可以。网页选中收集、右键菜单、快捷键、多行合并以及 Markdown 导出完全独立运行，不依赖任何本地或远程 TTS 服务。",
    },
  ],
};
