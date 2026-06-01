import { assetPath } from "@/lib/paths";

export type JdHighlight = {
  label: string;
  description: string;
};

export const profile = {
  nameKo: "강반석",
  nameEn: "Kang Banseok",
  role: "Associate PM · Problem Solver",
  headline: "전환은 우연이 아닙니다 — 고객 문제를 정의하고, 실험으로 증명하는 PM",
  oneLineIntro:
    "퍼포먼스 현장에서 CPA·ROAS를 보며 '무엇이 클릭을 넘어 전환을 만드는지'를 배웠고, 지금은 그 감각을 제품·가설·프로토타입으로 이어갑니다.",
  summary:
    "글로벌알파미디어에서 Meta·Google·TikTok 캠페인을 운영하며 UTM·GA4/GTM으로 '광고 클릭 → 문의 전환' 퍼널을 직접 설계했습니다. 동시에 Day Anchor(Next.js+Supabase PWA), Growth Analytics Hub(Meta·YouTube API Streamlit) 등 Live 앱을 직접 만들고, 130K+ 리뷰 마이닝·A/B 실험까지 — 마케팅의 후킹·측정·반복 개선을 PM 사이클에 그대로 적용합니다.",
  email: "kangbs2486@gmail.com",
  phone: "010-9630-2486",
  showPhone: true,
  location: "서울 관악구",
  githubUrl: "https://github.com/BANSEOK-KANG1",
  notionUrl: "https://www.notion.so/DB-326538a06daf8081af93f5dcdcadb04c",
  photoPath: "/images/profile.png",
  resumePdfPath: "/files/resume.pdf",
  targetRoles: [
    "Associate Problem Solver",
    "Product Manager",
    "Project Manager",
    "Growth PM",
  ],
  keywords: [
    "Performance → Product",
    "Conversion Funnel Design",
    "130K+ Review Mining",
    "A/B & Hypothesis Testing",
    "GA4 · GTM · UTM",
    "0→1 App Build",
    "API Integration",
    "Live Demo · Production",
    "AI-Augmented PM",
  ],
  jdHighlights: [
    {
      label: "고객 이해 · 리서치",
      description:
        "광고 소재 후킹처럼, 고객 목소리에서 '진짜 불편' 한 줄을 뽑아냄. 130K+ 리뷰·UT로 경험 붕괴 구간을 수치화",
    },
    {
      label: "문제 정의 · 가설 검증",
      description:
        "캠페인 A/B와 같은 마음으로 제품 가설 검증. Fact → Judgment → Decision — 틀리면 빠르게 pivot",
    },
    {
      label: "프로토타입 · 0→1 빌드",
      description:
        "랜딩 한 장보다 클릭 가능한 MVP. Day Anchor(PWA→Supabase 프로덕션), Growth Hub(Meta·YouTube API Streamlit Live) 직접 개발·배포",
    },
    {
      label: "데이터 기반 의사결정",
      description:
        "CPA·CVR·ROAS를 보던 사람답게 KPI를 '보고서 숫자'가 아니 '다음 액션'으로 연결. ER 재정의, 퍼널 병목 탐지",
    },
    {
      label: "크로스펑셔널 협업",
      description:
        "마케팅·데이터·개발 사이 '같은 언어' 만들기. UTM 네이밍·전환 이벤트·리포트 기준을 문서로 고정",
    },
    {
      label: "AI · LLM 활용",
      description:
        "인터뷰 요약·가설 초안·프로토타입·분석 스크립트까지. 생각→실행 간격을 하루 단위로 압축",
    },
  ] satisfies JdHighlight[],
};

export type EducationEntry = {
  period: string;
  school: string;
  degree: string;
  description?: string;
};

export const education: EducationEntry[] = [
  {
    period: "졸업",
    school: "경상국립대학교",
    degree: "동물생명과학전공",
  },
];

export type ContactLink = {
  label: string;
  href: string;
  external?: boolean;
  primary?: boolean;
};

export function getContactLinks(): ContactLink[] {
  const links: ContactLink[] = [
    {
      label: profile.email,
      href: `mailto:${profile.email}`,
      primary: true,
    },
  ];

  if (profile.showPhone) {
    links.push({
      label: profile.phone,
      href: `tel:${profile.phone.replace(/-/g, "")}`,
    });
  }

  links.push(
    {
      label: "GitHub",
      href: profile.githubUrl,
      external: true,
    },
    {
      label: "Notion",
      href: profile.notionUrl,
      external: true,
    },
    {
      label: "이력서 PDF",
      href: assetPath(profile.resumePdfPath),
    },
  );

  return links;
}
