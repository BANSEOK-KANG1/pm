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
    category: "제품 / 개발",
    items: [
      "Next.js / React / TypeScript",
      "Supabase (Auth, Postgres, Realtime)",
      "Streamlit",
      "FastAPI (학습 중)",
      "프로토타이핑 (0→1)",
      "PWA",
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
      "Vercel 배포",
      "Kaggle API / ETL",
    ],
  },
];
