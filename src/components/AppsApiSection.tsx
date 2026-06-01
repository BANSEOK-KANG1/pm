"use client";

import Link from "next/link";
import {
  buildIntro,
  shippedApps,
  apiPoweredTools,
  apiIntegrations,
  type ShippedApp,
} from "@/data/apps-api";
import { getProjectVisual } from "@/lib/project-visuals";
import Section from "./Section";
import VisualCover from "./VisualCover";

type Props = { alt?: boolean };

function AppCard({ app }: { app: ShippedApp; featured?: boolean }) {
  return (
    <article className="card-elevated group flex flex-col overflow-hidden rounded-2xl">
      <VisualCover
        id={app.id}
        badge={app.badge}
        className="rounded-none"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-semibold leading-snug group-hover:text-accent">
          {app.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-foreground/80">
          {app.tagline}
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {app.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {app.stack.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-md bg-surface px-2 py-0.5 text-[10px] font-medium text-muted"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3 border-t border-border pt-4 text-sm">
          {app.liveUrl && (
            <a
              href={app.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
            >
              Live Demo →
            </a>
          )}
          {app.githubUrl && (
            <a
              href={app.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-foreground hover:underline"
            >
              GitHub
            </a>
          )}
          {app.caseSlug && (
            <Link
              href={`/work/${app.caseSlug}`}
              className="text-muted hover:text-foreground hover:underline"
            >
              케이스
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function AppsApiSection({ alt }: Props) {
  return (
    <Section
      id="build"
      eyebrow="Build & Ship"
      title={buildIntro.title}
      subtitle={buildIntro.subtitle}
      alt={alt}
      wide
    >
      <p className="-mt-4 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
        {buildIntro.summary}
      </p>

      <div className="mt-8 grid grid-cols-3 gap-4 sm:max-w-md">
        {buildIntro.stats.map((s) => (
          <div key={s.label} className="stat-chip">
            <p className="text-2xl font-bold tracking-tight text-accent">
              {s.value}
            </p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-muted">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-semibold">Shipped — Live로 검증한 앱</h3>
        <p className="mt-1 text-sm text-muted">
          기획 → 프로토타입 → API 연동 → 배포까지 직접 완료
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shippedApps.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h3 className="text-sm font-semibold">API로 돌린 분석 · 실험 도구</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apiPoweredTools.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h3 className="text-sm font-semibold">연동한 API 스택</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {apiIntegrations.map((api) => {
            const visual = getProjectVisual("api");
            return (
              <div
                key={api.name}
                className="card-elevated rounded-xl p-4"
                style={{ borderTop: `3px solid ${visual.accent}` }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold">{api.name}</h4>
                  <span className="shrink-0 rounded-full bg-surface px-2 py-0.5 text-[10px] text-muted">
                    {api.category}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{api.note}</p>
                <p className="mt-3 text-xs text-muted">
                  {api.usedIn.join(" · ")}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
