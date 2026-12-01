export default {
  meta: {
    title: "Tiny Memo — Reúna trechos de texto da web em listas Markdown limpas",
    description: "O Tiny Memo é uma extensão Chrome MV3 leve que salva trechos selecionados da web em uma lista Markdown via menu de contexto, atalho ou botão flutuante, com TTS local opcional.",
  },
  hero: {
    eyebrow: "if9.cool / tiny-memo",
    title: "Tiny Memo",
    lede: "Uma extensão discreta para o Chrome que reúne trechos de texto selecionados em páginas da web em uma única lista Markdown — pronta para copiar e limpar em um clique.",
    entryHead: "Capture a frase exata, não a página inteira.",
    entryBody: "Salve citações com o botão direito, atalho de teclado ou botão flutuante na seleção, sem criar conta nem sincronizar com a nuvem.",
    ctaWaitlist: "Avise-me no lançamento",
    ctaLive: "Instalar Tiny Memo",
    ctaSecondary: "Comparar com Web Clippers",
    metaItems: ["Chrome MV3", "Somente armazenamento local", "10 idiomas na interface"],
    consoleTitle: "Popup · Fila Markdown",
    consoleBadge: "3 notas",
    sampleNotes: [
      "Cada trecho vira um item limpo de lista Markdown.",
      "Seleções com várias linhas são unidas em uma linha por padrão.",
      "Copie como Markdown ou use Copiar e limpar direto para a área de transferência.",
    ],
    dials: [
      { name: "Atalho", val: "Alt+Q / ⌃Q" },
      { name: "Unir linhas", val: "Ativo por padrão" },
      { name: "TTS local", val: "localhost:5020" },
    ],
  },
  pillars: {
    eyebrow: "Fluxo principal",
    title: "Feito para capturar trechos rápido, sem arquivamento pesado",
    lead: "Cada captura grava diretamente no chrome.storage.local do navegador e gera uma lista Markdown limpa na hora de exportar.",
    items: [
      { badge: "Menu", tone: "good", title: "Menu de contexto no botão direito", body: "Selecione qualquer trecho em uma página, clique com o botão direito e escolha Adicionar ao Tiny Memo." },
      { badge: "Atalho", tone: "", title: "Atalho de teclado personalizável", body: "Capture na hora com Alt+Q (ou MacCtrl+Q) e personalize a tecla nos atalhos de extensões do Chrome." },
      { badge: "Flutuante", tone: "sky", title: "Botões na seleção e ao passar o mouse", body: "Exiba Adicionar à nota e Reproduzir voz perto da seleção, além de ícones opcionais por regra CSS de site." },
      { badge: "Formato", tone: "good", title: "Mesclagem em uma única linha", body: "Remove quebras de linha acidentais para formar uma linha `- nota` organizada, com opção de desligar quando quiser." },
      { badge: "Voz", tone: "", title: "Leitura TTS local opcional", body: "Conecte-se ao seu servidor TTS local em localhost:5020 para escolher a voz ou ativar a leitura automática." },
      { badge: "Privacidade", tone: "warn", title: "Sem contas · 10 idiomas", body: "Todas as notas e regras CSS ficam no armazenamento local do navegador. 10 idiomas com detecção do sistema." },
    ],
  },
  deploy: {
    eyebrow: "Status de lançamento",
    title: "Em breve na Chrome Web Store",
    lead: "O Tiny Memo está finalizando o empacotamento para a Chrome Web Store e a revisão nos 10 idiomas.",
    liveSub: "O Tiny Memo já está disponível para Chrome e navegadores Chromium.",
    liveCta: "Abrir Chrome Web Store",
    waitlistBadge: "Lista de espera",
    waitlistSub: "Deixe seu e-mail para receber um único aviso no dia em que o Tiny Memo estrear na Chrome Web Store.",
    waitlistPlaceholder: "voce@exemplo.com",
    waitlistBtn: "Avise-me no lançamento",
    waitlistPromise: "Usado apenas para enviar um único e-mail de lançamento no seu idioma. Sem newsletters nem rastreamento.",
    specTitle: "Especificações da extensão",
    specs: [
      { k: "Arquitetura", v: "Chrome Manifest V3" },
      { k: "Gatilhos", v: "Menu de contexto · Atalho · Flutuante / Cursor" },
      { k: "Formato de saída", v: "Lista Markdown (- nota)" },
      { k: "TTS opcional", v: "HTTP local (localhost:5020)" },
      { k: "Armazenamento", v: "chrome.storage.local · Zero contas" },
    ],
  },
  faqHead: {
    eyebrow: "Dúvidas",
    title: "Perguntas frequentes",
  },
  faq: [
    {
      q: "O Tiny Memo envia minhas notas coletadas para algum servidor na nuvem?",
      a: "Não. Notas, configurações e regras CSS por site ficam apenas no chrome.storage.local do seu navegador. A única requisição opcional é para o seu serviço TTS local em http://localhost:5020 quando você usa a reprodução de voz.",
    },
    {
      q: "O que acontece ao clicar em Copiar e limpar?",
      a: "O Tiny Memo formata todas as notas acumuladas como uma lista Markdown (`- item`), grava na área de transferência e limpa a fila local para a próxima sessão de leitura.",
    },
    {
      q: "Como funcionam as regras de seletor por site?",
      a: "Com os ícones flutuantes experimentais ativados, você define pares de domínio + seletor CSS (ou captura o domínio da guia atual em um clique) para exibir os ícones apenas nos blocos desejados.",
    },
    {
      q: "Posso usar o Tiny Memo sem rodar um servidor TTS local?",
      a: "Sim. A coleta de texto, mesclagem de linhas, menu de contexto, atalho e exportação em Markdown funcionam de forma totalmente independente.",
    },
  ],
};
