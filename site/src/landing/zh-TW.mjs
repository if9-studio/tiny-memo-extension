export default {
  meta: {
    title: "Tiny Memo — 將網頁選取文字快速收集為整潔 Markdown 清單",
    description: "Tiny Memo 是一款輕量 Chrome MV3 瀏覽器擴充功能，支援透過右鍵選單、快捷鍵與行內按鈕收集網頁片段到 Markdown 清單，並提供可選本機 TTS 朗讀。",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "一款克制輕巧的 Chrome 擴充功能：把瀏覽網頁時選取的句子順手收進清單，一鍵複製為 Markdown 並清空。",
    entryHead: "只收需要的那幾句話，不搬運整張網頁。",
    entryBody: "無需註冊帳號或連線雲端資料庫，透過右鍵選單、快捷鍵或選取按鈕隨手記下，隨時匯出為乾淨的 Markdown 清單。",
    ctaWaitlist: "上線通知我",
    ctaLive: "安裝 Tiny Memo",
    ctaSecondary: "對比全能網頁剪藏",
    metaItems: ["Chrome MV3", "僅本機儲存", "10 語介面"],
    consoleTitle: "彈窗 · Markdown 暫存清單",
    consoleBadge: "3 筆筆記",
    sampleNotes: [
      "每筆摘錄都會整理成乾淨的 Markdown 無序清單。",
      "預設將多行選取合併為單行，排版不再零碎。",
      "支援一鍵「複製為 Markdown」或「複製並清空」。",
    ],
    dials: [
      { name: "快捷鍵", val: "Alt+Q / ⌃Q" },
      { name: "多行合併", val: "預設開啟" },
      { name: "本機 TTS", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "核心流程",
    title: "專注片段摘錄，而不是重型收藏庫",
    lead: "每一次收錄都直接寫入瀏覽器本機 chrome.storage.local，需要時立刻以標準 Markdown 清單帶走。",
    items: [
      { badge: "選單", tone: "good", title: "右鍵選單快速收錄", body: "在任意網頁選取文字後按右鍵，點擊「新增至 Tiny Memo」即可立刻追加至筆記清單。" },
      { badge: "快捷鍵", tone: "", title: "可自訂鍵盤快捷鍵", body: "按下預設 Alt+Q（Mac 為 MacCtrl+Q）即時收錄，也可在 Chrome 快捷鍵設定中自由修改。" },
      { badge: "行內", tone: "sky", title: "選取浮動與懸停按鈕", body: "選取文字時在旁側顯示「新增至筆記」與「播放語音」，並支援依網域規則開啟懸停圖示。" },
      { badge: "排版", tone: "good", title: "多行文字合併為單行", body: "自動將跨行選取整理成緊緻的一行 `- 內容`，可在彈窗設定中隨時開啟或關閉。" },
      { badge: "朗讀", tone: "", title: "可選本機 TTS 語音服務", body: "僅連線本機執行的 localhost:5020 TTS 服務，支援多語種發音人與選取自動朗讀。" },
      { badge: "隱私", tone: "warn", title: "零帳號體系 · 10 語介面", body: "所有筆記與網站 CSS 規則皆留在本機儲存，支援 10 種介面語言切換與跟隨系統語言。" },
    ],
  },
  deploy: {
    eyebrow: "發佈狀態",
    title: "即將上架 Chrome 線上應用程式商店",
    lead: "Tiny Memo 正在完成 Chrome 線上應用程式商店打包規範與 10 語最終核驗。",
    liveSub: "Tiny Memo 已開放下載，支援 Chrome 與 Chromium 核心瀏覽器。",
    liveCta: "前往 Chrome 線上應用程式商店",
    waitlistBadge: "預熱候補名單",
    waitlistSub: "留下電子郵件，Tiny Memo 正式上架 Chrome 線上應用程式商店當天我們會寄給你一封通知信。",
    waitlistPlaceholder: "you@example.com",
    waitlistBtn: "上線通知我",
    waitlistPromise: "僅用於在正式發佈當天寄送一封對應語言的通知信，絕無電子報或廣告打擾。",
    specTitle: "擴充功能規格",
    specs: [
      { k: "規範架構", v: "Chrome Manifest V3" },
      { k: "收集觸發", v: "右鍵選單 · 快捷鍵 · 行內/懸停按鈕" },
      { k: "匯出格式", v: "Markdown 清單（- 筆記）" },
      { k: "可選朗讀", v: "本機 HTTP（localhost:5020）" },
      { k: "儲存與帳號", v: "chrome.storage.local · 零帳號" },
    ],
  },
  faqHead: {
    eyebrow: "常見問題",
    title: "常見問題解答",
  },
  faq: [
    {
      q: "Tiny Memo 會把收集的筆記上傳到雲端伺服器嗎？",
      a: "不會。所有筆記內容、偏好設定與網站選擇器規則都只儲存在瀏覽器本機的 chrome.storage.local 中。僅當你主動使用朗讀功能時，擴充功能才會請求你本機執行的 http://localhost:5020 介面。",
    },
    {
      q: "點擊「複製並清空」會發生什麼？",
      a: "擴充功能會將目前所有筆記格式化為 `- 筆記內容` 的 Markdown 清單寫入系統剪貼簿，隨後清空本機暫存清單，方便你開始下一輪收集。",
    },
    {
      q: "「網站元素選擇器規則」有什麼作用？",
      a: "開啟實驗性的懸停行內圖示後，你可以為特定網域新增 CSS 選擇器規則（支援一鍵填入目前分頁網域），讓懸停圖示只出現在對話條目或正文段落上。",
    },
    {
      q: "不執行本機 TTS 服務也能正常使用嗎？",
      a: "可以。網頁選取收集、右鍵選單、快捷鍵、多行合併以及 Markdown 匯出完全獨立運作，不依賴任何本機或遠端 TTS 服務。",
    },
  ],
};
