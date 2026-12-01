export default {
  meta: {
    title: "Tiny Memo — 선택한 웹 텍스트를 깔끔한 Markdown 목록으로 수집",
    description: "Tiny Memo는 우클릭 메뉴, 단축키, 인라인 버튼으로 선택한 웹 문장을 Markdown 목록으로 모으고 선택적 로컬 TTS 읽기를 지원하는 가벼운 Chrome MV3 확장 프로그램입니다.",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "웹서핑 중 선택한 문장만 가볍게 모아 클릭 한 번으로 Markdown 목록으로 복사하고 비우는 Chrome 확장 프로그램입니다.",
    entryHead: "페이지 전체가 아니라 필요한 문장만 담으세요.",
    entryBody: "계정 생성이나 클라우드 동기화 없이 우클릭, 단축키, 인라인 선택 버튼으로 바로 메모를 쌓아 둘 수 있습니다.",
    ctaWaitlist: "출시 알림 받기",
    ctaLive: "Tiny Memo 설치",
    ctaSecondary: "웹 클리퍼와 비교",
    metaItems: ["Chrome MV3", "로컬 저장 전용", "10개 언어 UI 지원"],
    consoleTitle: "팝업 · Markdown 대기열",
    consoleBadge: "3개 메모",
    sampleNotes: [
      "수집한 모든 문장은 깔끔한 Markdown 글머리 기호 항목이 됩니다.",
      "여러 줄 선택은 기본 설정으로 한 줄로 병합됩니다.",
      "한 번에 Markdown으로 복사하거나 복사 후 비울 수 있습니다.",
    ],
    dials: [
      { name: "단축키", val: "Alt+Q / ⌃Q" },
      { name: "한 줄 병합", val: "기본 켜짐" },
      { name: "로컬 TTS", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "핵심 기능",
    title: "무거운 아카이브가 아닌 빠른 발췌 수집을 위한 설계",
    lead: "모든 수집 경로는 브라우저의 chrome.storage.local에 직접 저장되며 필요할 때 바로 Markdown 목록으로 내보냅니다.",
    items: [
      { badge: "메뉴", tone: "good", title: "우클릭 컨텍스트 메뉴", body: "웹페이지에서 텍스트를 선택한 뒤 마우스 오른쪽 버튼을 클릭해 Tiny Memo에 추가할 수 있습니다." },
      { badge: "단축키", tone: "", title: "사용자 지정 단축키", body: "기본 Alt+Q(Mac은 MacCtrl+Q)로 즉시 저장하며 Chrome 단축키 설정에서 원하는 키로 변경할 수 있습니다." },
      { badge: "인라인", tone: "sky", title: "선택 및 호버 인라인 버튼", body: "텍스트 선택 시 메모 추가·음성 재생 버튼을 띄우고, 사이트별 CSS 규칙으로 호버 아이콘도 제어합니다." },
      { badge: "정리", tone: "good", title: "여러 줄 선택 한 줄 병합", body: "불필요한 줄바꿈을 깔끔한 단일 `- 메모` 줄로 정리해 주며 설정에서 언제든 켜고 끌 수 있습니다." },
      { badge: "음성", tone: "", title: "선택적 로컬 TTS 재생", body: "로컬에서 실행 중인 localhost:5020 TTS 서버에 연결해 음성 선택 및 자동 읽기를 사용할 수 있습니다." },
      { badge: "프라이버시", tone: "warn", title: "계정 불필요 · 10개 언어", body: "모든 메모와 사이트 규칙은 브라우저 로컬에만 저장됩니다. 시스템 언어 추적 포함 10개 언어를 지원합니다." },
    ],
  },
  deploy: {
    eyebrow: "출시 상태",
    title: "Chrome 웹 스토어 출시 준비 중",
    lead: "Tiny Memo는 Chrome 웹 스토어 패키징과 10개 언어 최종 검수를 마무리하고 있습니다.",
    liveSub: "Tiny Memo는 Chrome 및 Chromium 기반 브라우저에서 바로 설치할 수 있습니다.",
    liveCta: "Chrome 웹 스토어 열기",
    waitlistBadge: "출시 전 대기자 명단",
    waitlistSub: "이메일 주소를 남기시면 Tiny Memo가 Chrome 웹 스토어에 공개되는 날 한 통의 알림 메일을 보내드립니다.",
    waitlistPlaceholder: "you@example.com",
    waitlistBtn: "출시 알림 받기",
    waitlistPromise: "선택하신 언어로 출시 안내 메일 한 통을 보내는 데만 사용됩니다. 뉴스레터나 추적은 없습니다.",
    specTitle: "확장 프로그램 사양",
    specs: [
      { k: "매니페스트", v: "Chrome Manifest V3" },
      { k: "수집 방식", v: "우클릭 · 단축키 · 인라인/호버" },
      { k: "내보내기 형식", v: "Markdown 목록 (- 메모)" },
      { k: "선택 TTS", v: "로컬 HTTP (localhost:5020)" },
      { k: "저장소 및 계정", v: "chrome.storage.local · 계정 없음" },
    ],
  },
  faqHead: {
    eyebrow: "자주 묻는 질문",
    title: "FAQ",
  },
  faq: [
    {
      q: "Tiny Memo가 수집한 메모를 외부 서버로 전송하나요?",
      a: "아니요. 수집한 메모, 설정, 사이트별 CSS 선택자 규칙은 모두 브라우저 내부의 chrome.storage.local에만 저장됩니다. 음성 재생 기능을 사용할 때만 사용자가 직접 실행한 http://localhost:5020으로 요청을 보냅니다.",
    },
    {
      q: "'복사 후 비우기'를 누르면 어떻게 되나요?",
      a: "현재 모인 모든 메모를 `- 내용` 형식의 Markdown 목록으로 클립보드에 복사한 뒤 로컬 목록을 비워 다음 작업을 바로 준비합니다.",
    },
    {
      q: "사이트 선택자 규칙은 어디에 쓰이나요?",
      a: "실험적 호버 아이콘 기능을 켰을 때 도메인과 CSS 선택자를 등록하면 원하는 채팅 메시지나 본문 단락에만 아이콘을 표시할 수 있습니다.",
    },
    {
      q: "로컬 TTS 서버 없이도 사용할 수 있나요?",
      a: "네. 텍스트 수집, 여러 줄 병합, 우클릭·단축키 저장, Markdown 복사는 모두 TTS 서버 없이 단독으로 동작합니다.",
    },
  ],
};
