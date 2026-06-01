# PM Problem Solver Portfolio

강반석 님의 PM 포트폴리오 + 이력서 사이트. 레브잇 APS(Associate Problem Solver) 핏에 맞춰 실제 GitHub 프로젝트를 기반으로 구성했습니다.

## Live Demo

**[https://banseok-kang1.github.io/pm/](https://banseok-kang1.github.io/pm/)**

로컬: `http://localhost:3000` (개발) · `http://localhost:3000/pm/` (프로덕션 base path 미리보기)

## 기술 스택

- Next.js 16 (App Router) + TypeScript + React 19
- Tailwind CSS v4
- Framer Motion (섹션 애니메이션)
- Vercel 배포 권장

## 사이트 구조

```
/                     홈 (단일 페이지)
/work/[slug]          케이스 상세 (문제→가설→실험→결과)
```

### 홈 섹션

- **Hero** — 프로필, CTA (이메일, GitHub, Notion, 이력서)
- **Problem Solver Fit** — APS 자격요건 ↔ 프로젝트 매핑
- **Featured Cases** — 주요 케이스 카드
- **Skills & Tools** — 스킬 그룹
- **Experience** — 경력 타임라인
- **Contact** — 연락처, 학력, 지원 포지션

## 로컬 실행

```bash
npm install
npm run dev
```

## 빌드 & 배포

```bash
npm run build
npm start
```

### GitHub Pages

1. `main` 브랜치 push
2. GitHub 저장소 Settings → Pages → Source: **GitHub Actions**
3. Repository Variables:
   - `BASE_PATH` = `/pm`
   - `SITE_URL` = `https://banseok-kang1.github.io`

로컬에서 base path 포함 빌드:

```bash
BASE_PATH=/pm npm run build
npx serve out
```

## 콘텐츠 수정

모든 텍스트는 `src/data/` 폴더에서 관리:

| 파일 | 내용 |
|------|------|
| `profile.ts` | 이름, 연락처, 소개, 학력 |
| `fit.ts` | Problem Solver Fit 매핑 |
| `projects.ts` | 케이스 스터디 (문제→가설→결과) |
| `experience.ts` | 경력 타임라인 |
| `skills.ts` | 스킬 그룹 |

### 이력서 PDF

`public/files/resume.pdf`에 PDF를 넣으면 Hero의 "이력서 PDF" 버튼이 연결됩니다.

### 전화번호 공개

`src/data/profile.ts`에서 `showPhone: false`로 변경하면 숨길 수 있습니다.

## 프로젝트 매핑 (GitHub 기반)

| 프로젝트 | APS Fit | GitHub |
|----------|---------|--------|
| trend-review-analysis | 문제 구조화 | [링크](https://github.com/BANSEOK-KANG1/trend-review-analysis) |
| yt-trend | 방향성 찾기 (KPI 재정의) | [링크](https://github.com/BANSEOK-KANG1/yt-trend) |
| day-anchor | 빠른 실행 (0→1 빌드) | [링크](https://github.com/BANSEOK-KANG1/day-anchor) |
| kpop-ab-lab | 높은 수용성 (A/B 실험) | [링크](https://github.com/BANSEOK-KANG1/kpop-ab-lab) |
| olist-ecommerce | 커머스 도메인 | [링크](https://github.com/BANSEOK-KANG1/Kaggle-SQLite-Streamlit-) |
