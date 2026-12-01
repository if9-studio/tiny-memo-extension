export default {
  meta: {
    title: "Tiny Memo — 選択した Web テキストを Markdown リストへ素早く収集",
    description: "Tiny Memo は Web ページ上の選択テキストを右クリック、ショートカット、またはインラインボタンで Markdown リストに収集する軽量 Chrome MV3 拡張機能です。",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "閲覧中のページから必要な一文だけを素早く集め、ワンクリックで Markdown リストとしてコピー＆消去できる軽量 Chrome 拡張機能です。",
    entryHead: "ページ丸ごとではなく、必要な一節だけを。",
    entryBody: "クラウド登録やデータベース同期は不要。右クリック・ショートカット・選択時ボタンで、そのまま手元のリストへ積み上げます。",
    ctaWaitlist: "公開通知を登録",
    ctaLive: "Tiny Memo を追加",
    ctaSecondary: "Web クリッパーと比較",
    metaItems: ["Chrome MV3", "ローカル保存完結", "10 言語 UI 対応"],
    consoleTitle: "ポップアップ · Markdown キュー",
    consoleBadge: "3 件",
    sampleNotes: [
      "収集した抜粋はきれいな Markdown 箇条書きになります。",
      "複数行の選択テキストは初期設定で 1 行に結合されます。",
      "ワンクリックでコピー、またはコピー後にリストを空にできます。",
    ],
    dials: [
      { name: "ショートカット", val: "Alt+Q / ⌃Q" },
      { name: "1 行結合", val: "初期設定オン" },
      { name: "ローカル TTS", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "主な機能",
    title: "重いアーカイブではなく、素早いメモ収集のために",
    lead: "すべての入力経路はブラウザ内の chrome.storage.local に直接保存され、必要なときにすぐ Markdown として取り出せます。",
    items: [
      { badge: "メニュー", tone: "good", title: "右クリックメニューから追加", body: "テキストを選択して右クリックし、「Tiny Memo に追加」を選ぶだけですぐにリストへ追記されます。" },
      { badge: "ショートカット", tone: "", title: "変更可能なショートカット", body: "Alt+Q（Mac は MacCtrl+Q）で即座に保存。Chrome の拡張機能ショートカット設定から自由に割り当てできます。" },
      { badge: "インライン", tone: "sky", title: "選択ボタン＆ホバーアイコン", body: "選択範囲の近くに「メモに追加」「音声を再生」を表示。実験的機能としてホバー時のアイコン表示にも対応。" },
      { badge: "整形", tone: "good", title: "複数行の自動 1 行結合", body: "改行を含む選択テキストを余計な空行のない 1 行の「- メモ」にまとめます（設定でオフにも可能）。" },
      { badge: "音声", tone: "", title: "オプションのローカル TTS", body: "ローカルで動作する TTS サービス（localhost:5020）と連携し、音声選択や選択時の自動読み上げに対応。" },
      { badge: "プライバシー", tone: "warn", title: "アカウント不要・10 言語対応", body: "メモとサイト別 CSS ルールはブラウザ内にのみ保存。10 言語の UI とシステム言語自動追従を備えています。" },
    ],
  },
  deploy: {
    eyebrow: "公開状況",
    title: "Chrome ウェブストア公開準備中",
    lead: "Tiny Memo は現在、Chrome ウェブストア向けパッケージと 10 言語の最終確認を進めています。",
    liveSub: "Tiny Memo は Chrome および Chromium 系ブラウザで利用できます。",
    liveCta: "Chrome ウェブストアを開く",
    waitlistBadge: "公開前ウェイトリスト",
    waitlistSub: "メールアドレスを登録すると、Chrome ウェブストア公開当日に 1 通だけ通知をお送りします。",
    waitlistPlaceholder: "you@example.com",
    waitlistBtn: "公開通知を受け取る",
    waitlistPromise: "お選びの言語で公開通知を 1 通お送りするためだけに使用します。メルマガ配信や追跡は行いません。",
    specTitle: "拡張機能の仕様",
    specs: [
      { k: "マニフェスト", v: "Chrome Manifest V3" },
      { k: "収集方法", v: "右クリック · ショートカット · インライン/ホバー" },
      { k: "出力形式", v: "Markdown 箇条書き（- メモ）" },
      { k: "任意 TTS", v: "ローカル HTTP（localhost:5020）" },
      { k: "保存とアカウント", v: "chrome.storage.local · アカウント不要" },
    ],
  },
  faqHead: {
    eyebrow: "よくある質問",
    title: "FAQ",
  },
  faq: [
    {
      q: "収集したメモは外部サーバーに送信されますか？",
      a: "いいえ。収集したメモ、設定、サイト別 CSS セレクタ設定はすべてブラウザ内の chrome.storage.local に保存されます。音声機能を使う場合のみ、ユーザー自身が起動した http://localhost:5020 へ接続します。",
    },
    {
      q: "「コピーして空にする」を押すとどうなりますか？",
      a: "溜まっているメモを `- テキスト` 形式の Markdown リストに整形してクリップボードへコピーし、拡張機能内のリストを空にします。",
    },
    {
      q: "サイト別セレクタ設定は何に使いますか？",
      a: "ホバー時のインラインアイコンを有効にしている場合、ドメインと CSS セレクタの組み合わせを登録することで、特定のチャット欄や記事本文だけにアイコンを表示できます。",
    },
    {
      q: "ローカル TTS サーバーなしでも使えますか？",
      a: "はい。テキスト収集、1 行結合、右クリック・ショートカット保存、Markdown コピーはすべて単体で動作します。",
    },
  ],
};
