export type ShippedApp = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  apis: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseSlug?: string;
  badge?: string;
};

export type ApiIntegration = {
  name: string;
  category: string;
  usedIn: string[];
  note: string;
};

export const buildIntro = {
  title: "직접 만든 앱 · API 연동",
  subtitle:
    "기획 문서에서 멈추지 않고, 클릭 가능한 앱과 API 파이프라인까지 직접 만들어 검증합니다.",
  summary:
    "Day Anchor는 PWA 프로토타입에서 Next.js + Supabase 프로덕션까지 직접 배포했고, Growth Analytics Hub는 Meta·YouTube API를 Streamlit 앱으로 연결해 Live Demo까지 운영 중입니다. 분석·실험 프로젝트도 YouTube, Kaggle, Wikimedia 등 API를 붙여 '데이터 → 액션'까지 한 사람이 이어갑니다.",
  stats: [
    { label: "Live 앱", value: "3+" },
    { label: "연동 API", value: "6+" },
    { label: "0→1 빌드", value: "직접" },
  ],
};

export const shippedApps: ShippedApp[] = [
  {
    id: "day-anchor",
    name: "Day Anchor",
    tagline: "캘린더 중심 데일리 플래너 — 프로덕션 PWA",
    description:
      "일정·체크리스트·메모·하루 회고를 한 화면에. 바닐라 PWA로 UX 검증 후 Next.js + Supabase Auth/Realtime으로 전환하고 Vercel에 배포했습니다.",
    stack: ["Next.js", "Supabase", "PWA", "Vercel"],
    apis: ["Supabase Auth · Postgres · Realtime · Storage"],
    liveUrl: "https://day-anchor.vercel.app",
    githubUrl: "https://github.com/BANSEOK-KANG1/day-anchor",
    caseSlug: "day-anchor",
    badge: "Production",
  },
  {
    id: "growth-analytics-hub",
    name: "Growth Analytics Hub",
    tagline: "Meta 소재 분석 + YouTube KR 트렌드 — Streamlit Live",
    description:
      "Meta Marketing API로 소재·CPA/CTR 패턴을 분석하고, YouTube Data API로 키워드 gap → Shoot Brief를 자동 생성하는 멀티페이지 Streamlit 앱. Railway/Streamlit Cloud 배포.",
    stack: ["Streamlit", "Python", "Railway", "Docker"],
    apis: ["Meta Marketing API", "YouTube Data API v3"],
    liveUrl: "https://growth-peter.streamlit.app/",
    githubUrl: "https://github.com/BANSEOK-KANG1/Growth/tree/main/apps/meta-creative-analyzer",
    caseSlug: "growth-analytics-hub",
    badge: "Live Demo",
  },
  {
    id: "pm-portfolio",
    name: "PM Portfolio",
    tagline: "이 사이트 — Next.js static export + GitHub Pages",
    description:
      "APS 핏 케이스 스터디형 PM 포트폴리오. Next.js App Router, static export, GitHub Actions 자동 배포까지 직접 구축.",
    stack: ["Next.js", "TypeScript", "Tailwind", "GitHub Actions"],
    apis: [],
    liveUrl: "https://banseok-kang1.github.io/pm/",
    githubUrl: "https://github.com/BANSEOK-KANG1/pm",
    badge: "This site",
  },
];

export const apiPoweredTools: ShippedApp[] = [
  {
    id: "yt-trend",
    name: "YouTube Trend Analyzer",
    tagline: "YouTube Data API → KPI 재정의",
    description:
      "키워드·기간·지역별 영상 데이터 수집 후 참여율(ER) 중심 KPI로 콘텐츠 성과 판단 기준을 고정.",
    stack: ["Python", "pandas", "matplotlib"],
    apis: ["YouTube Data API v3"],
    githubUrl: "https://github.com/BANSEOK-KANG1/yt-trend",
    caseSlug: "yt-trend",
  },
  {
    id: "kpop-ab-lab",
    name: "K-POP A/B Lab",
    tagline: "다중 API + Streamlit 실험 앱",
    description:
      "YouTube·Wikimedia·Last.fm 신호로 K-Buzz Index를 만들고, Streamlit에서 헤드라인 A/B 실험 UI까지 구현.",
    stack: ["Python", "Streamlit", "A/B Testing"],
    apis: ["YouTube API", "Wikimedia Pageviews", "Last.fm"],
    githubUrl: "https://github.com/BANSEOK-KANG1/kpop-ab-lab",
    caseSlug: "kpop-ab-lab",
  },
  {
    id: "olist-dashboard",
    name: "Olist E-commerce Dashboard",
    tagline: "Kaggle API ETL + Streamlit 대시보드",
    description:
      "GitHub Actions로 Kaggle API → SQLite ETL 자동화 후, Streamlit에서 필터·지표·차트 탐색.",
    stack: ["Streamlit", "SQLite", "GitHub Actions", "SQLAlchemy"],
    apis: ["Kaggle API"],
    githubUrl: "https://github.com/BANSEOK-KANG1/Kaggle-SQLite-Streamlit-",
    caseSlug: "olist-ecommerce",
  },
];

export const apiIntegrations: ApiIntegration[] = [
  {
    name: "YouTube Data API v3",
    category: "콘텐츠 · 트렌드",
    usedIn: ["Growth Analytics Hub", "yt-trend", "K-POP A/B Lab"],
    note: "트렌딩·키워드 검색 → ER/KPI 분석, Shoot Brief 생성",
  },
  {
    name: "Meta Marketing API",
    category: "퍼포먼스 · 소재",
    usedIn: ["Growth Analytics Hub"],
    note: "소재 메타·CPA/CTR/CVR → Direction Brief 자동 생성",
  },
  {
    name: "Supabase",
    category: "백엔드 · 실시간",
    usedIn: ["Day Anchor"],
    note: "Auth, Postgres CRUD, Realtime 동기화, Storage",
  },
  {
    name: "Kaggle API",
    category: "데이터 · ETL",
    usedIn: ["Olist Dashboard"],
    note: "CSV 자동 다운로드 → SQLite 적재 파이프라인",
  },
  {
    name: "Wikimedia · Last.fm",
    category: "다중 신호",
    usedIn: ["K-POP A/B Lab"],
    note: "화제성 지수(K-Buzz Index) 다중 신호 정규화",
  },
  {
    name: "OpenAI API",
    category: "AI · 자동화",
    usedIn: ["PM 워크플로", "Agent 시나리오 테스트"],
    note: "인터뷰 요약, 가설 초안, 추천 로직 검증",
  },
];
