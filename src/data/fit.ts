export type FitEntry = {
  id: string;
  requirement: string;
  description: string;
  projectSlug: string;
  projectTitle: string;
  evidence: string;
};

export const fitEntries: FitEntry[] = [
  {
    id: "structure",
    requirement: "처음 보는 문제를 빠르게 구조화",
    description:
      "트렌드 급증 국면에서 평점이 무너지는 패턴 — 마케팅에서 '수요는 늘었는데 전환(만족)이 깨지는' 상황과 동일한 구조. 130K+ 리뷰로 본질이 기능 부족이 아닌 경험 순서 미정렬임을 증명.",
    projectSlug: "trend-review-analysis",
    projectTitle: "수요 급증 시 경험 품질 붕괴 탐지",
    evidence: "130K+ 리뷰 데이터, Pearson r = -0.441 (p < 0.001)",
  },
  {
    id: "direction",
    requirement: "정답 없는 상황에서 방향성 찾기",
    description:
      "조회수는 '클릭 후킹' 지표, ER은 '진짜 반응' 지표 — 퍼포머가 CPA와 CVR을 분리해 보듯, 콘텐츠 KPI를 참여율(ER)로 재정의해 의사결정 기준을 고정.",
    projectSlug: "yt-trend",
    projectTitle: "YouTube 콘텐츠 KPI 재정의",
    evidence: "조회수 → 참여율(ER) 지표 전환, QA 체크리스트 수립",
  },
  {
    id: "execution",
    requirement: "생각과 실행 사이의 간격이 짧음",
    description:
      "랜딩 페이지 A/B처럼, 아이디어를 당일 클릭 가능한 MVP로 — Day Anchor(PWA→Supabase 프로덕션), Growth Hub(Meta·YouTube API Streamlit Live) 직접 개발·배포.",
    projectSlug: "day-anchor",
    projectTitle: "Day Anchor — 캘린더 기반 데일리 플래너",
    evidence: "Day Anchor + Growth Hub Live Demo, Vercel·Streamlit 배포",
  },
  {
    id: "resilience",
    requirement: "틀렸을 때 빠르게 수정, 높은 수용성",
    description:
      "광고 소재 A/B와 같은 프레임으로 헤드라인 가설 검증. K-Buzz Index로 '화제성'을 수치화하고, 틀리면 빠르게 pivot.",
    projectSlug: "kpop-ab-lab",
    projectTitle: "K-POP A/B Lab",
    evidence: "감정형 vs 정보형 헤드라인 A/B, 다중 신호 정규화 지수",
  },
];
