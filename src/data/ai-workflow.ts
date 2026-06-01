export type AiTool = {
  name: string;
  category: string;
  useCases: string[];
};

export type AiWorkflow = {
  title: string;
  description: string;
  tools: string[];
  deliverables: string[];
};

export type FutureCapability = {
  area: string;
  what: string;
  how: string;
  example: string;
};

export const aiTools: AiTool[] = [
  {
    name: "ChatGPT / Claude",
    category: "리서치 · 기획 · 문서",
    useCases: [
      "고객 인터뷰 질문지·스크립트 초안 작성",
      "경쟁사·시장 리서치 요약 및 구조화",
      "PRD·실험 설계 문서·회고 템플릿 작성",
      "정성 피드백(리뷰·인터뷰) 클러스터링 및 패턴 도출",
    ],
  },
  {
    name: "Cursor / Codex",
    category: "프로토타이핑 · 개발",
    useCases: [
      "Next.js + Supabase 프로토타입 빠른 구현 (Day Anchor)",
      "Streamlit 대시보드·분석 도구 제작",
      "API 연동·ETL 스크립트 작성 및 리팩토링",
      "기능 아이디어를 당일 내 클릭 가능한 프로토타입으로 전환",
    ],
  },
  {
    name: "OpenAI API / Prompt Engineering",
    category: "제품 · 분석 자동화",
    useCases: [
      "쇼핑 Agent 시나리오 테스트 (의도 파악·추천 로직 검증)",
      "리뷰·피드백 텍스트 분류 및 감성 분석",
      "A/B 실험 변형(헤드라인·카피) 생성 및 평가",
      "데이터 분석 결과 해석 및 액션 제안 초안",
    ],
  },
  {
    name: "Notion AI / 문서 자동화",
    category: "협업 · 지식 관리",
    useCases: [
      "회의록·인터뷰 노트 → 가설·액션 아이템 정리",
      "실험 결과·판단 기록을 검색 가능한 지식베이스로 축적",
      "팀 온보딩·프로세스 문서 작성",
    ],
  },
];

export const aiWorkflows: AiWorkflow[] = [
  {
    title: "고객 이해 → 가설 → 실험 (Problem Solver 루프)",
    description:
      "레브잇 APS 업무 흐름에 맞춘 AI 활용 루프입니다. 고객 인터뷰·UT 결과를 AI로 구조화하고, 가설을 세운 뒤, 프로토타입·A/B 실험으로 검증합니다.",
    tools: ["Claude", "Notion", "Cursor", "Streamlit"],
    deliverables: [
      "인터뷰 인사이트 요약 + 가설 목록",
      "실험 설계 문서 (측정 지표, 성공 기준)",
      "프로토타입 또는 A/B 실험 결과 리포트",
    ],
  },
  {
    title: "데이터 분석 → 의사결정 (Judgment 루프)",
    description:
      "분석 결과를 '숫자 나열'이 아니라 '다음 액션'으로 연결하는 워크플로우입니다.",
    tools: ["Python", "ChatGPT", "Streamlit"],
    deliverables: [
      "Fact → Judgment → Decision 형식 분석 리포트",
      "대시보드 또는 시각화",
      "다음 검증 항목 및 실험 제안",
    ],
  },
  {
    title: "0→1 프로토타이핑 (Build 루프)",
    description:
      "아이디어를 당일~수일 내 클릭 가능한 프로토타입으로 만드는 루프입니다.",
    tools: ["Cursor", "Next.js", "Supabase", "Vercel"],
    deliverables: [
      "동작하는 MVP 또는 PWA",
      "사용자 테스트용 데모 URL",
      "피드백 반영 후 빠른 iteration",
    ],
  },
];

export const futureCapabilities: FutureCapability[] = [
  {
    area: "쇼핑 AI Agent (레브잇 도메인)",
    what: "사용자 의도 파악 → 상품 추천 → 구매 전환까지의 Agent 경험 기획·검증",
    how: "OpenAI API로 Agent 시나리오 시뮬레이션, Prompt로 추천 로직 테스트, UT로 실제 반응 검증",
    example:
      "'여름에 입을 옷 추천해줘' → 의도 파악 정확도, 추천 적절성, 전환까지의 friction point 분석",
  },
  {
    area: "고객 인터뷰 · UT 자동화",
    what: "인터뷰 녹음/노트 → 인사이트 추출 → 가설 생성까지 AI 파이프라인",
    how: "Claude로 인터뷰 전사·클러스터링, Notion에 가설·실험 항목 자동 정리",
    example:
      "10명 UT 후 '공통 pain point 3개 + 우선 검증 가설 2개'를 1시간 내 도출",
  },
  {
    area: "실험 설계 · A/B 자동화",
    what: "가설 → 변형 생성 → 실험 실행 → 결과 해석까지 빠른 iteration",
    how: "Prompt로 A/B 변형 생성, Streamlit으로 실험 UI, Python으로 통계 검증",
    example:
      "kpop-ab-lab 패턴을 쇼핑 Agent UI/카피 A/B에 확장",
  },
  {
    area: "이커머스 데이터 · 경험 품질 모니터링",
    what: "수요 급증 시 경험 품질 붕괴를 사전 탐지하는 대시보드·알림",
    how: "trend-review-analysis 패턴을 실시간 모니터링 도구로 확장, AI로 리뷰 감성·키워드 자동 분류",
    example:
      "주간 트렌드 지수 + 리뷰 평점 + CS 문의량을 함께 보는 early warning 시스템",
  },
  {
    area: "내부 도구 · Problem Solver 페어 지원",
    what: "Problem Solver(개발)와 페어로 일할 때 PM이 직접 만들 수 있는 내부 도구",
    how: "FastAPI + OpenAI + Streamlit으로 분석·실험·리포트 자동화 도구 제작",
    example:
      "고객 피드백 입력 → 자동 분류 → 주간 인사이트 리포트 생성",
  },
];

export const aiSummary =
  "퍼포머 시절 '오늘 쓴 광고비가 내일 ROAS로 돌아오는지'를 보던 것처럼, AI도 '오늘 세운 가설을 내일 프로토타입으로 검증할 수 있는지'를 기준으로 씁니다. 인터뷰 요약·가설 초안·MVP·분석 리포트까지 — Problem Solver와 페어로 일할 때 실험 주기를 하루 단위로 압축하는 도구입니다.";
