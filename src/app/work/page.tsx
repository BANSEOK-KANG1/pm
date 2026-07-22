import Link from "next/link";
import type { Metadata } from "next";
import { Footer } from "@/components/Contact";
import VisualCover from "@/components/VisualCover";
import { projects } from "@/data/projects";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Work Archive — 강반석 PM Portfolio",
  description:
    "PM 케이스·앱·데이터 프로젝트를 한 화면에서 보는 Work Archive. 문제→가설→검증→결정 구조로 정리했습니다.",
};

export default function WorkArchivePage() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <>
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Work Archive
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
            케이스 · 앱 · 데이터 프로젝트 한눈에
          </h1>
          <p className="mt-4 max-w-2xl text-muted leading-relaxed">
            Featured와 보조 케이스를 분리해 두었습니다. 채용 담당자가{" "}
            <strong className="font-semibold text-foreground">
              문제 정의 → 가설 → 검증 → 결정
            </strong>{" "}
            순으로 빠르게 훑을 수 있게 구성했습니다.
          </p>

          <nav
            className="mt-6 flex flex-wrap gap-2"
            aria-label="포트폴리오 주요 페이지"
          >
            <Link
              href="/"
              className="rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-semibold transition-colors hover:border-accent/40 hover:text-accent"
            >
              PM 홈
            </Link>
            <span
              aria-current="page"
              className="rounded-xl border border-accent bg-accent/10 px-3.5 py-2 text-sm font-semibold text-accent"
            >
              Work Archive
            </span>
            <a
              href={assetPath("/#fit")}
              className="rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-semibold transition-colors hover:border-accent/40 hover:text-accent"
            >
              APS Fit
            </a>
            <a
              href="https://banseok-kang1.github.io/Growth/"
              className="rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-semibold transition-colors hover:border-accent/40 hover:text-accent"
              target="_blank"
              rel="noreferrer"
            >
              Growth 포트폴리오
            </a>
          </nav>
        </div>

        <section className="mb-14">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">Featured</h2>
              <p className="mt-1 text-sm text-muted">
                홈에 노출하는 대표 케이스 {featured.length}개
              </p>
            </div>
            <a
              href={assetPath("/#cases")}
              className="text-sm font-semibold text-accent hover:underline"
            >
              홈 Featured 섹션 →
            </a>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((project) => (
              <ArchiveCard key={project.slug} project={project} featured />
            ))}
          </div>
        </section>

        {more.length > 0 && (
          <section>
            <div className="mb-5">
              <h2 className="text-xl font-bold">More Work</h2>
              <p className="mt-1 text-sm text-muted">
                보조·연계 프로젝트 {more.length}개
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {more.map((project) => (
                <ArchiveCard key={project.slug} project={project} />
              ))}
            </div>
          </section>
        )}
      </div>
      <Footer />
    </>
  );
}

function ArchiveCard({
  project,
  featured = false,
}: {
  project: (typeof projects)[number];
  featured?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}/`}
      className="group card-elevated flex flex-col overflow-hidden rounded-2xl transition-transform hover:-translate-y-0.5"
    >
      <VisualCover id={project.slug} className="h-36 w-full" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex flex-wrap items-center gap-2">
          {featured && (
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent">
              Featured
            </span>
          )}
          {project.period && (
            <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium text-muted">
              {project.period}
            </span>
          )}
        </div>
        <h3 className="text-lg font-semibold leading-snug group-hover:text-accent">
          {project.title}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-medium text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="mt-1 text-sm font-semibold text-accent">보기 →</span>
      </div>
    </Link>
  );
}
