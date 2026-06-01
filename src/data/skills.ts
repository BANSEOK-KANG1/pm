export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "마케팅 / 그로스",
    items: [
      "Meta / Google / Naver / TikTok 광고 운영",
      "GA4 / GTM / UTM — 전환 퍼널 설계",
      "CPA / CVR / ROAS · 문의 전환율 분석",
      "Airbridge (앱 어트리뷰션)",
      "Microsoft Clarity · CRM / 리드 퍼널",
      "소재·랜딩 A/B식 반복 개선",
    ],
  },
  {
    category: "데이터 / 분석",
    items: [
      "Python (pandas, matplotlib)",
      "SQL / SQLite",
      "130K+ 리뷰 마이닝 · 상관분석",
      "A/B 테스트 · 가설 검증 설계",
      "퍼널 병목 탐지 · KPI 재정의",
    ],
  },
  {
    category: "제품 / 앱 개발",
    items: [
      "Next.js / React / TypeScript — 프로덕션 PWA (Day Anchor)",
      "Supabase Auth · Postgres · Realtime · Storage API",
      "Streamlit 멀티페이지 앱 · Live Demo 배포",
      "FastAPI (학습 중) · REST API 설계",
      "PWA · Vercel / Railway / GitHub Pages 배포",
      "0→1 프로토타입 → 프로덕션 직접 전환",
    ],
  },
  {
    category: "API 연동",
    items: [
      "YouTube Data API v3 — 트렌드·키워드·ER 분석",
      "Meta Marketing API — 소재·CPA/CTR/CVR 분석",
      "Kaggle API — ETL 자동화 (GitHub Actions)",
      "Supabase REST · Realtime API",
      "Wikimedia · Last.fm — 다중 신호 지수",
      "OpenAI API — Agent·분석 자동화",
    ],
  },
  {
    category: "협업 / 도구",
    items: [
      "Notion",
      "GitHub / GitHub Actions",
      "Figma (기본)",
      "ChatGPT / Claude / Cursor",
      "Prompt Engineering / OpenAI API",
      "Vercel · Railway 배포",
    ],
  },
];
