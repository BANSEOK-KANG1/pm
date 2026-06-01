"use client";

import Link from "next/link";
import {
  buildIntro,
  shippedApps,
  apiPoweredTools,
  apiIntegrations,
  type ShippedApp,
} from "@/data/apps-api";
import Section from "./Section";

type Props = { alt?: boolean };

function AppRow({ app, emphasized = false }: { app: ShippedApp; emphasized?: boolean }) {
  return (
    <article
      className={`px-5 py-5 ${emphasized ? "bg-accent/5 md:px-6 md:py-6" : ""}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {app.badge && (
              <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent">
                {app.badge}
              </span>
            )}
            <h3 className="font-semibold leading-snug">{app.name}</h3>
          </div>
          <p className="mt-1 text-sm font-medium text-foreground/90">
            {app.tagline}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3 text-sm">
          {app.liveUrl && (
            <a
              href={app.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent hover:underline"
            >
              Live →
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

      <p className="mt-3 text-sm leading-relaxed text-muted">{app.description}</p>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs">
        <div>
          <span className="font-medium text-foreground/80">Stack</span>
          <span className="ml-2 text-muted">{app.stack.join(" · ")}</span>
        </div>
        {app.apis.length > 0 && (
          <div>
            <span className="font-medium text-foreground/80">API</span>
            <span className="ml-2 text-muted">{app.apis.join(" · ")}</span>
          </div>
        )}
      </div>
    </article>
  );
}

export default function AppsApiSection({ alt }: Props) {
  return (
    <Section
      id="build"
      title={buildIntro.title}
      subtitle={buildIntro.subtitle}
      alt={alt}
    >
      <p className="-mt-4 text-sm leading-relaxed text-muted md:text-base">
        {buildIntro.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-6 border-y border-border py-5">
        {buildIntro.stats.map((s) => (
          <div key={s.label}>
            <p className="text-2xl font-bold tracking-tight text-accent">
              {s.value}
            </p>
            <p className="text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">Shipped — Live로 검증한 앱</h3>
        <p className="mt-1 text-sm text-muted">
          기획 → 프로토타입 → API 연동 → 배포까지 직접 완료한 프로덕션·Live Demo
        </p>
        <div className="mt-4 divide-y divide-border overflow-hidden rounded-lg border border-accent/30">
          {shippedApps.map((app) => (
            <AppRow key={app.id} app={app} emphasized />
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">API로 돌린 분석 · 실험 도구</h3>
        <p className="mt-1 text-sm text-muted">
          외부 API를 붙여 데이터 수집 → 가설 검증 → 액션까지 이어지는 도구
        </p>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {apiPoweredTools.map((app) => (
            <AppRow key={app.id} app={app} />
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">연동한 API 스택</h3>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {apiIntegrations.map((api) => (
            <div key={api.name} className="px-5 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-medium">{api.name}</h4>
                <span className="text-xs text-muted">{api.category}</span>
              </div>
              <p className="mt-1.5 text-sm text-muted">{api.note}</p>
              <p className="mt-2 text-xs text-muted">
                사용: {api.usedIn.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
