export type PmPrinciple = {
  title: string;
  description: string;
  example: string;
};

export type CommunicationStyle = {
  title: string;
  when: string;
  how: string;
  outcome: string;
};

export const pmPrinciples: PmPrinciple[] = [
  {
    title: "문제를 먼저, 솔루션은 나중에",
    description:
      "기능이나 캠페인 아이디어가 먼저 나오면 '지금 해결하려는 문제가 무엇인가'부터 되묻습니다. 트렌드 급증 시 평점 하락 프로젝트에서도 '기능 추가'가 아닌 '경험 순서 미정렬'이 본질임을 데이터로 확인했습니다.",
    example:
      "trend-review-analysis — 130K+ 리뷰 분석 후 '왜 불만이 늘었나'가 아니라 '수요 증가 → 경험 붕괴 → 평점 하락' 연쇄 구조로 재정의",
  },
  {
    title: "지표는 결론이 아니라 대화의 시작",
    description:
      "숫자를 보고 끝내지 않고, '이 숫자가 의미하는 것'과 '다음에 검증할 것'을 함께 적습니다. 조회수 KPI를 참여율(ER)로 재정의한 것도 '무엇을 측정할 것인가'를 먼저 정한 결과입니다.",
    example:
      "yt-trend — 조회수만으로는 콘텐츠 성과를 판단할 수 없다는 문제 정의 → ER 기준으로 실험 설계",
  },
  {
    title: "가설을 문장으로 고정하고, 틀리면 빠르게 수정",
    description:
      "아이디어를 'H1, H2' 형태로 적어 두면 팀과의 대화가 명확해집니다. A/B 실험에서도 가설이 틀렸을 때 이유를 파악하고 다음 실험으로 넘어가는 것을 중요하게 생각합니다.",
    example:
      "kpop-ab-lab — 감정형 vs 정보형 헤드라인 A/B, K-Buzz Index로 화제성 측정 프레임 구축",
  },
  {
    title: "생각과 실행 사이의 간격을 짧게",
    description:
      "기획 문서만 쓰고 끝내지 않고, 프로토타입·대시보드·분석 스크립트까지 직접 만들어 가설을 검증합니다. Day Anchor는 바닐라 PWA에서 Next.js 프로덕션까지 직접 이어갔습니다.",
    example:
      "day-anchor — 프로토타입 UX 검증 → Supabase 백엔드 → Vercel 배포까지 0→1",
  },
];

export const communicationStyles: CommunicationStyle[] = [
  {
    title: "마케팅 ↔ 데이터 팀 브릿지",
    when: "광고 매체별 성과 판단이 불명확할 때",
    how: "UTM 규칙, GA4/GTM 이벤트 구조, 문의 전환 퍼널을 문서화하고 '어떤 숫자를 보면 무엇을 판단할 수 있는지' 기준을 공유",
    outcome: "글로벌알파미디어에서 CPA·CVR·문의 전환율 기준 캠페인 판단 체계 정리",
  },
  {
    title: "분석 결과 → 액션 제안",
    when: "데이터 분석 결과를 팀에 전달할 때",
    how: "Fact(관찰) → Judgment(해석) → Decision(선택) → Next(다음 검증) 형식으로 정리. 과장 없이 한계도 함께 기술",
    outcome: "trend-review-analysis README에서 '기능 추가보다 경험 순서 조정' 의사결정 도출",
  },
  {
    title: "고객 목소리 → 제품 언어로 번역",
    when: "리뷰·인터뷰·UT 결과를 제품 개선으로 연결할 때",
    how: "정성 피드백을 '어떤 상황에서, 어떤 기대와 다른 경험을 했는가'로 구조화하고, 가설과 실험 항목으로 변환",
    outcome: "리뷰 텍스트 분석 + 트렌드 지수 연계로 경험 품질 병목 구간 도출",
  },
  {
    title: "불확실성을 숨기지 않고 공유",
    when: "정답이 없는 상황에서 방향을 정해야 할 때",
    how: "'확실한 것 / 아직 모르는 것 / 다음에 검증할 것'을 구분해 공유. 팀이 같은 전제 위에서 논의할 수 있게 함",
    outcome: "Growth 포트폴리오에서 '성과 과장보다 판단 기준과 한계 인식'을 명시",
  },
];

export const workingApproach = {
  title: "일하는 방식",
  summary:
    "퍼포머 출신이라 '숫자가 안 오르면 가설이 틀린 것'이라는 전제에서 시작합니다. 유저 보이스 → 후킹 포인트 추출 → 가설 문장화 → 프로토타입·A/B로 검증 → 결과를 투명하게 공유. Problem Solver와 페어로 일할 때 이 리듬이 가장 잘 맞습니다.",
  bullets: [
    "리뷰·UT·인터뷰에서 '한 줄 후킹'과 실험 항목을 동시에 뽑아냄",
    "프로토타입·대시보드·분석 스크립트로 직접 검증 — 문서에서 멈추지 않음",
    "Fact → Judgment → Decision 형식으로 의사결정 기록",
    "틀렸을 때 이유를 파악하고 빠르게 pivot (높은 수용성)",
    "마케팅·데이터·개발 팀 사이 측정 기준·언어 정렬",
  ],
};
