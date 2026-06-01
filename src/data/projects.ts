export type ProjectCase = {
  slug: string;
  title: string;
  summary: string;
  period?: string;
  tags: string[];
  featured: boolean;
  githubUrl?: string;
  liveUrl?: string;
  problem: string;
  hypothesis: string[];
  method: string[];
  results: string[];
  decision: string;
  learnings: string[];
  metrics?: { label: string; value: string }[];
};

export const projects: ProjectCase[] = [
  {
    slug: "trend-review-analysis",
    title: "수요 급증 시 경험 품질 붕괴 탐지",
    summary:
      "트렌드(수요) 상승 국면에서 리뷰 평점이 통계적으로 유의미하게 하락하는 패턴을 검증하고, 기능 추가가 아니라 기대 관리/경험 순서 조정이 핵심 해결 방향임을 도출했습니다.",
    period: "2025",
    tags: ["Data Analysis", "Hypothesis Testing", "E-commerce", "Python"],
    featured: true,
    githubUrl: "https://github.com/BANSEOK-KANG1/trend-review-analysis",
    problem:
      "주차별 리뷰 수가 급증하는 구간에서 평균 평점이 급격히 하락하는 패턴이 반복적으로 관찰되었습니다. 트렌드 상승이 오히려 평점 하락으로 이어지면 성장 성과가 장기 LTV를 훼손할 위험이 있었습니다.",
    hypothesis: [
      "H1. 트렌드 지수가 상승할수록 평균 평점은 하락한다.",
      "H2. 리뷰 수가 급증하는 주에는 평점 하락 폭이 더 커진다.",
    ],
    method: [
      "리뷰 130K+ (score, at, content) + 주별 트렌드 지수 데이터 병합",
      "ISO year-week 기준 주차 정렬 및 병합",
      "주별 추이 라인차트, 산점도, 3변수 시각화",
      "Pearson / Spearman 상관분석",
    ],
    results: [
      "Pearson r = -0.441 (p = 4.81e-16) — 유의미한 음의 상관 확인",
      "Spearman ρ = -0.235 (p = 3.26e-05)",
      "트렌드 상승 → 운영/UX 병목 → 경험 붕괴 → 평점 하락 연쇄 구조 가능성 도출",
    ],
    decision:
      "기능 추가보다 '경험 제공 순서 조정'을 우선. 주문 이전 단계에서 기대치 관리와 정보 제공 타이밍을 재설계하는 방향을 선택했습니다.",
    learnings: [
      "데이터 분석은 결론이 아니라 의사결정을 가능하게 하기 위한 수단",
      "문제의 본질은 기능 부족이 아니라 기대 관리 및 경험 순서의 미정렬일 수 있음",
      "성장(수요 증가)과 경험 품질(평점)은 트레이드오프가 아니라 동시 관리해야 할 지표",
    ],
    metrics: [
      { label: "리뷰 데이터", value: "130K+" },
      { label: "Pearson r", value: "-0.441" },
      { label: "p-value", value: "4.81e-16" },
    ],
  },
  {
    slug: "yt-trend",
    title: "YouTube 콘텐츠 KPI 재정의",
    summary:
      "조회수 중심 KPI의 한계를 문제로 정의하고, 참여율(ER)을 핵심 판단 지표로 재정의해 의사결정 기준을 고정했습니다.",
    period: "2025",
    tags: ["KPI Design", "Content Analytics", "Python", "YouTube API"],
    featured: true,
    githubUrl: "https://github.com/BANSEOK-KANG1/yt-trend",
    problem:
      "조회수가 높은 콘텐츠가 항상 사용자 반응이 좋은 것은 아닙니다. 자극적인 제목은 클릭을 유도할 수 있지만, 실제 참여로 이어지는지는 별도의 문제입니다. 콘텐츠 성과를 판단할 일관된 기준(KPI)이 필요했습니다.",
    hypothesis: [
      "H1. 조회수와 참여율(ER)은 상관관계가 낮다.",
      "H2. 특정 키워드 패턴은 높은 ER과 연관된다.",
    ],
    method: [
      "YouTube Data API로 키워드·기간·지역별 영상 데이터 수집",
      "참여율(ER = 좋아요 + 댓글 / 조회수)을 주요 KPI로 설정",
      "제목·설명 텍스트 토큰화 및 키워드 빈도 분석",
      "워드클라우드, 조회수 대비 ER 분포 시각화",
      "지표 오해 가능성 QA 체크리스트 수립",
    ],
    results: [
      "조회수 중심 KPI의 한계를 정량적으로 확인",
      "참여율(ER) 기반 콘텐츠 유형별 반응 차이 도출",
      "이후 실험과 의사결정이 흔들리지 않도록 기준 고정",
    ],
    decision:
      "단기 노출 성과(조회수)가 아닌 사용자 반응의 질(참여율)을 핵심 KPI로 채택하고, 콘텐츠 기획·제작 의사결정의 기준으로 사용합니다.",
    learnings: [
      "지표를 재정의하는 것 자체가 PM의 핵심 역량",
      "데이터 분석 전에 '무엇을 측정할 것인가'를 먼저 정의해야 함",
      "QA 관점의 체크리스트가 분석 결과의 신뢰도를 높임",
    ],
  },
  {
    slug: "growth-analytics-hub",
    title: "Growth Analytics Hub — Meta · YouTube API 앱",
    summary:
      "Meta Marketing API로 소재·CPA/CTR 패턴을 분석하고, YouTube Data API로 KR 트렌드 vs 마케팅 키워드 gap → Shoot Brief를 생성하는 Streamlit 멀티페이지 앱. Live Demo 운영 중.",
    period: "2025 – 2026",
    tags: ["Streamlit", "Meta Marketing API", "YouTube API", "Live App"],
    featured: false,
    githubUrl:
      "https://github.com/BANSEOK-KANG1/Growth/tree/main/apps/meta-creative-analyzer",
    liveUrl: "https://growth-peter.streamlit.app/",
    problem:
      "퍼포머로 일하면서 '소재·콘텐츠 방향을 데이터로 도출하는 도구'가 필요했지만, 리포트만으로는 팀과 빠르게 실험하기 어려웠습니다. Meta 소재 성과와 YouTube 트렌드를 API로 붙인 클릭 가능한 앱이 필요했습니다.",
    hypothesis: [
      "H1. Meta Marketing API로 소재 메타(카피, CTA, 포맷)와 CPA/CTR/CVR을 연결하면 다음 소재 방향 Brief를 자동 생성할 수 있다.",
      "H2. YouTube Data API로 KR 트렌드 vs 마케팅 키워드 gap을 보면 이번 주 촬영·콘텐츠 액션을 도출할 수 있다.",
    ],
    method: [
      "Streamlit 멀티페이지 앱 구조 (Meta Creative / YouTube KR Trends)",
      "Meta Marketing API — 소재 메타 + 성과 지표 통합, Direction Brief 생성",
      "YouTube Data API v3 — 트렌딩·키워드 검색, engagement gap 분석",
      "Docker + Railway / Streamlit Cloud 배포, Secrets로 API Key 관리",
    ],
    results: [
      "Live Demo 배포 (growth-peter.streamlit.app)",
      "Meta 소재 Direction Brief + YouTube Shoot Brief 자동 생성",
      "Growth 포트폴리오와 Live App 연동",
    ],
    decision:
      "분석 노트북이 아닌 '팀이 바로 쓰는 앱' 형태로 Streamlit 선택. API Key는 Secrets 분리, Meta는 Sample mode 기본으로 공개 URL 안전성 확보.",
    learnings: [
      "PM이 API 스펙·쿼터·에러 핸들링을 이해하면 개발팀과의 대화 속도가 빨라짐",
      "Live Demo가 있으면 '만들 수 있다'가 아니라 '돌아간다'로 증명됨",
      "퍼포먼스 현장 문제 → API 연동 앱으로 직접 연결하는 패턴 확립",
    ],
    metrics: [
      { label: "연동 API", value: "Meta + YouTube" },
      { label: "배포", value: "Live Demo" },
      { label: "페이지", value: "2+" },
    ],
  },
  {
    slug: "day-anchor",
    title: "Day Anchor — 캘린더 기반 데일리 플래너",
    summary:
      "큰 월간 달력을 중심으로 일정, 체크리스트, 메모, 하루 회고를 관리하는 Next.js + Supabase PWA. 프로토타입에서 프로덕션까지 0→1 빌드.",
    period: "2025 – 2026",
    tags: ["Next.js", "Supabase", "PWA", "0→1 Build", "Live App"],
    featured: true,
    githubUrl: "https://github.com/BANSEOK-KANG1/day-anchor",
    liveUrl: "https://day-anchor.vercel.app",
    problem:
      "기존 플래너 앱은 기능이 분산되어 있어 하루의 맥락(일정+할일+메모+회고)을 한 화면에서 관리하기 어려웠습니다. 캘린더 중심 UX로 통합된 데일리 플래너가 필요했습니다.",
    hypothesis: [
      "H1. 월간 달력 중심 UI가 일정·할일·메모 통합 관리에 더 적합하다.",
      "H2. Supabase Realtime 동기화로 기기 간 데이터 일관성을 유지할 수 있다.",
    ],
    method: [
      "바닐라 JS PWA 프로토타입으로 UX 검증",
      "Next.js 15 + Supabase Auth/Postgres/Storage/Realtime API 연동",
      "일정 블록 CRUD, 체크리스트, 텍스트/음성 메모, 7일 인사이트 구현",
      "Vercel 배포 및 PWA 홈화면 설치 지원",
    ],
    results: [
      "프로토타입 → 프로덕션 전환 완료",
      "실시간 기기 간 동기화 구현",
      "Vercel Production 배포 (day-anchor.vercel.app)",
    ],
    decision:
      "프로토타입 UI를 유지하면서 Supabase 백엔드를 붙이는 점진적 전환 전략을 선택. 기능 추가보다 핵심 UX(캘린더 중심) 완성도를 우선했습니다.",
    learnings: [
      "프로토타입을 버리지 않고 프로덕션으로 이어가는 것이 빠른 검증에 유리",
      "생각(기획)과 실행(코드) 사이의 간격을 짧게 유지하는 것이 핵심",
      "0→1 빌드 경험은 PM으로서 개발팀과의 협업 역량을 높임",
    ],
  },
  {
    slug: "kpop-ab-lab",
    title: "K-POP A/B Lab — 실험 설계",
    summary:
      "K-POP·엔터 산업을 위한 A/B 테스트와 동향 파악. K-Buzz Index(다중 신호 정규화·가중합)와 헤드라인 프레이밍 A/B 실험.",
    period: "2025",
    tags: ["A/B Testing", "Experiment Design", "Python", "Streamlit"],
    featured: true,
    githubUrl: "https://github.com/BANSEOK-KANG1/kpop-ab-lab",
    problem:
      "K-POP 콘텐츠의 화제성을 단일 지표로 측정하기 어렵고, 헤드라인 프레이밍(감정형 vs 정보형)이 클릭률·체류시간에 미치는 영향을 검증할 실험 프레임이 필요했습니다.",
    hypothesis: [
      "H1. YouTube 조회 + Wikipedia Pageviews + Last.fm 팬심 신호를 정규화·가중합하면 주간 화제성 지수(K-Buzz Index)를 만들 수 있다.",
      "H2. 감정형 헤드라인이 정보형보다 클릭률은 높지만 체류시간은 낮을 수 있다.",
    ],
    method: [
      "무료 API(YouTube, Wikimedia, Last.fm)로 다중 신호 수집",
      "z-score 정규화 → 가중합으로 K-Buzz Index 계산",
      "Streamlit A/B 앱으로 헤드라인 프레이밍 실험 (감정형 vs 정보형)",
      "A/B 로그 CSV 저장 및 결과 분석 템플릿",
    ],
    results: [
      "K-Buzz Index 계산 파이프라인 구축",
      "헤드라인 A/B 실험 프레임워크 구현",
      "가설이 틀렸을 때 빠르게 방향 수정 가능한 구조 확립",
    ],
    decision:
      "단일 지표가 아닌 다중 신호 정규화 방식을 채택. A/B 실험은 로컬/Streamlit 환경에서 빠르게 반복할 수 있도록 설계했습니다.",
    learnings: [
      "실험 설계는 '맞추기'가 아니라 '빠르게 틀리고 수정하기'가 목적",
      "0원(무료 API)으로도 충분한 실험 프레임을 만들 수 있음",
      "높은 수용성 = 가설이 틀렸을 때 이유를 파악하고 빠르게 수정하는 능력",
    ],
  },
  {
    slug: "olist-ecommerce",
    title: "Olist 이커머스 ETL/대시보드",
    summary:
      "Kaggle Olist 브라질 이커머스 데이터셋을 GitHub Actions로 주기적 동기화하고, SQLite + Streamlit으로 상호작용 대시보드를 구축했습니다.",
    period: "2025",
    tags: ["E-commerce", "ETL", "Streamlit", "SQL", "GitHub Actions"],
    featured: false,
    githubUrl: "https://github.com/BANSEOK-KANG1/Kaggle-SQLite-Streamlit-",
    problem:
      "이커머스 데이터를 수동으로 다운로드·정제·적재하는 과정이 반복적이고, 필터·지표·차트를 상호작용적으로 탐색할 도구가 필요했습니다.",
    hypothesis: [
      "H1. GitHub Actions로 ETL을 자동화하면 데이터 신선도를 유지할 수 있다.",
      "H2. Streamlit + SQLite로 충분한 상호작용 대시보드를 만들 수 있다.",
    ],
    method: [
      "Kaggle API로 CSV 다운로드 → 정제 → SQLite 적재 ETL 파이프라인",
      "GitHub Actions 매일 새벽 ETL 자동 실행",
      "Streamlit 메인 앱 + 추가 대시보드 페이지",
      "SQLAlchemy 모델/헬퍼 구성",
    ],
    results: [
      "ETL 자동화 파이프라인 구축",
      "Streamlit 상호작용 대시보드 구현",
      "이커머스 도메인 데이터 분석 경험 확보",
    ],
    decision:
      "클라우드 DB 대신 SQLite + GitHub Actions 조합으로 0원 인프라로 시작. 데이터 파이프라인 자동화에 집중했습니다.",
    learnings: [
      "이커머스 도메인(주문, 배송, 리뷰, 고객) 데이터 구조 이해",
      "ETL 자동화는 분석의 전제 조건",
      "레브잇 같은 커머스 AI 회사에 직접 연결되는 도메인 경험",
    ],
  },
  {
    slug: "growth-portfolio",
    title: "Growth Performance Portfolio",
    summary:
      "인하우스 퍼포먼스/그로스/CRM 직무 지원을 위한 케이스 스터디형 포트폴리오. Astro + GitHub Pages로 구축.",
    period: "2024 – 2026",
    tags: ["Portfolio", "Astro", "Growth Marketing", "Case Study"],
    featured: false,
    githubUrl: "https://github.com/BANSEOK-KANG1/Growth",
    liveUrl: "https://banseok-kang1.github.io/Growth/",
    problem:
      "마케팅 실무 경험을 '광고를 해봤다'가 아니라 '광고비가 어디서 성과로 이어지고 어디서 새는지 추적해 다음 액션으로 바꾸는 사람'으로 보여줄 필요가 있었습니다.",
    hypothesis: [
      "H1. 케이스 스터디 형식이 단순 이력서 나열보다 판단력을 더 잘 보여준다.",
    ],
    method: [
      "Astro 5 + MDX + TypeScript로 케이스 스터디형 포트폴리오 구축",
      "4개 케이스 스터디 + Featured Dashboard 프로젝트",
      "GitHub Pages + GitHub Actions 자동 배포",
    ],
    results: [
      "케이스 스터디형 포트폴리오 사이트 배포 완료",
      "퍼널 분석, CRM, 크리에이티브 인텔리전스 등 다양한 케이스 정리",
    ],
    decision:
      "디자이너형 포트폴리오가 아닌 채용용 랜딩페이지 형태로 구성. 성과 과장보다 판단 기준과 한계 인식을 명확히 기술.",
    learnings: [
      "포트폴리오 자체가 '문제를 정의하고 해결하는' 프로젝트",
      "실제 회사 데이터는 익명화하거나 범위값으로 처리하는 것이 중요",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCase | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCase[] {
  return projects.filter((p) => p.featured);
}
