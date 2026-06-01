export type ExperienceEntry = {
  period: string;
  category: string;
  title: string;
  company?: string;
  description: string;
  bullets?: string[];
};

export const experienceTimeline: ExperienceEntry[] = [
  {
    period: "2025 – 2026",
    category: "Performance Marketing",
    company: "글로벌알파미디어",
    title: "퍼포먼스마케터 — 전환을 만드는 숫자를 매일 본 사람",
    description:
      "해외 타깃 B2C·앱 캠페인을 Meta·Google·Naver·TikTok에서 운영하며, '클릭은 났는데 왜 문의가 안 오지?'를 CPA·CVR·ROAS로 매일 검증했습니다. 광고만 돌리는 역할이 아니라, 측정 구조부터 고쳐야 성과가 보이는 구조를 경험했습니다.",
    bullets: [
      "국가·채널·소재별 ROAS·문의 전환율 비교 → 예산 재배분 근거 제시",
      "UTM 네이밍·문의하기 클릭·폼 제출 이벤트 분리 — 매체별 성과 판단 가능하게 정리",
      "소재·랜딩·타깃 조합 A/B식 운영 — '감'이 아닌 숫자로 개선안 작성",
      "Meta·Google·TikTok 멀티채널 리포팅 및 주간 성과 리뷰",
    ],
  },
  {
    period: "2025 – 2026",
    category: "Tracking & Measurement",
    company: "글로벌알파미디어",
    title: "GA4/GTM — 광고 클릭 → 문의 전환 퍼널 설계",
    description:
      "광고비는 쓰는데 '어떤 매체가 실제 전환을 만드는지' 모르는 상태가 문제였습니다. UTM 규칙을 표준화하고, 문의하기 클릭 → 폼 진입 → 제출 완료를 이벤트로 분리해 퍼널을 보이게 만들었습니다.",
  },
  {
    period: "2025 – 2026",
    category: "App Growth Funnel",
    company: "글로벌알파미디어",
    title: "외국인 대상 병원 예약 앱 — 설치 → 예약 전환 흐름 분석",
    description:
      "앱 설치 수와 예약 전환 사이에 갈라진 구간이 어디인지 채널·국가별로 분리해 볼 필요가 있었습니다. Airbridge 이벤트 구조를 검토하고, 유입 채널별 전환 차이를 비교할 수 있는 분석 흐름을 설계했습니다.",
  },
  {
    period: "2025 – 2026",
    category: "App & API Build",
    company: "개인 프로젝트",
    title: "직접 앱 개발 · API 연동 — Live Demo까지",
    description:
      "PM으로서 '만들 수 있다'를 증명하기 위해, 기획에서 멈추지 않고 클릭 가능한 앱과 API 파이프라인을 직접 구축했습니다. Supabase 백엔드 PWA, Meta·YouTube API Streamlit, Kaggle ETL까지 — Problem Solver와 페어로 일할 때 프로토타입·API 스펙 대화가 가능한 수준입니다.",
    bullets: [
      "Day Anchor — Next.js + Supabase Realtime PWA, Vercel 프로덕션 (day-anchor.vercel.app)",
      "Growth Analytics Hub — Meta Marketing API + YouTube Data API, Streamlit Live (growth-peter.streamlit.app)",
      "yt-trend · kpop-ab-lab · Olist — YouTube/Kaggle/Wikimedia API 연동 분석·실험 도구",
      "PM Portfolio — Next.js static export + GitHub Pages 자동 배포 (banseok-kang1.github.io/pm)",
    ],
  },
  {
    period: "2025 – 2026",
    category: "Personal Project",
    company: "개인 프로젝트",
    title: "PM 사고 실습 — 6개+ 프로젝트로 가설→검증 루프 반복",
    description:
      "마케팅 현장에서 배운 '측정→개선' 리듬을 제품 PM 사이클로 옮기기 위해, 문제 정의·가설 검증·0→1 빌드를 직접 반복했습니다.",
    bullets: [
      "130K+ 리뷰로 '수요 급증 → 경험 붕괴' 패턴 검증 (trend-review-analysis)",
      "조회수 KPI → 참여율(ER) 재정의 — 콘텐츠 성과 판단 기준 전환 (yt-trend)",
      "Day Anchor — PWA 프로토타입 → Next.js + Supabase 프로덕션 (day-anchor)",
      "K-POP A/B Lab — 헤드라인 프레이밍 실험 설계 (kpop-ab-lab)",
      "Olist 이커머스 ETL·대시보드 (Kaggle-SQLite-Streamlit)",
    ],
  },
];
