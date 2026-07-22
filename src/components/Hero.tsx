"use client";

import Image from "next/image";
import { profile, getContactLinks } from "@/data/profile";
import { assetPath } from "@/lib/paths";
import VisualCover from "./VisualCover";

const liveApps = [
  {
    id: "day-anchor",
    name: "Day Anchor",
    url: "https://day-anchor.vercel.app",
    label: "Production",
  },
  {
    id: "growth-analytics-hub",
    name: "Growth Hub",
    url: "https://growth-peter.streamlit.app/",
    label: "Live Demo",
  },
];

export default function Hero() {
  const contactLinks = getContactLinks();

  return (
    <section
      id="intro"
      className="relative overflow-hidden border-b border-border"
    >
      <div className="pointer-events-none absolute inset-0 mesh-gradient" />

      <div className="relative mx-auto max-w-5xl px-6 py-16 md:min-h-[calc(100vh-4rem)] md:py-20">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(220px,260px)_minmax(0,1fr)] md:gap-12 lg:gap-14">
          <aside className="mx-auto w-full max-w-[260px] md:sticky md:top-24 md:mx-0">
            <div className="photo-glow relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={assetPath(profile.photoPath)}
                alt={`${profile.nameKo} 프로필 사진`}
                fill
                className="object-cover object-top"
                priority
                sizes="(max-width: 768px) 260px, 260px"
              />
            </div>
            <div className="mt-4 text-center md:text-left">
              <h1 className="text-xl font-bold tracking-tight">
                {profile.nameKo}
                <span className="mt-0.5 block text-sm font-normal text-muted md:inline md:ml-2">
                  {profile.nameEn}
                </span>
              </h1>
              <p className="mt-1 text-sm text-muted">{profile.role}</p>
              <p className="text-sm text-muted">{profile.location}</p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {liveApps.map((app) => (
                <a
                  key={app.id}
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-elevated group overflow-hidden rounded-xl"
                >
                  <VisualCover
                    id={app.id}
                    badge={app.label}
                    compact
                    className="rounded-none"
                  />
                  <p className="px-2 py-2 text-center text-xs font-medium group-hover:text-accent">
                    {app.name}
                  </p>
                </a>
              ))}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="card-elevated rounded-2xl p-5 md:p-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-accent">
                Contact
              </h2>
              <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-muted">이메일</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${profile.email}`}
                      className="break-all font-medium text-accent hover:underline"
                    >
                      {profile.email}
                    </a>
                  </dd>
                </div>
                {profile.showPhone && (
                  <div>
                    <dt className="text-xs text-muted">전화</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`tel:${profile.phone.replace(/-/g, "")}`}
                        className="font-medium hover:text-accent hover:underline"
                      >
                        {profile.phone}
                      </a>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs text-muted">GitHub</dt>
                  <dd className="mt-0.5">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent hover:underline"
                    >
                      github.com/BANSEOK-KANG1
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Notion</dt>
                  <dd className="mt-0.5">
                    <a
                      href={profile.notionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-accent hover:underline"
                    >
                      Portfolio DB →
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
                {contactLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className={`pill transition-colors ${
                      link.primary
                        ? "border-accent/30 bg-accent/10 text-accent"
                        : "text-muted hover:border-accent/20 hover:text-foreground"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 md:mt-10">
              <span className="pill border-accent/30 bg-accent/10 text-accent">
                PM Portfolio · Problem Solver Fit
              </span>
              <h2 className="mt-4 text-2xl font-bold leading-snug tracking-tight md:text-3xl md:leading-tight lg:text-4xl">
                {profile.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90 md:text-lg">
                {profile.oneLineIntro}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {profile.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#build"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition hover:bg-accent/90"
                >
                  직접 만든 앱 · API 보기 →
                </a>
                <a
                  href={assetPath("/work/")}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-accent/40 hover:text-accent"
                >
                  Work Archive
                </a>
                <a
                  href="https://banseok-kang1.github.io/Growth/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-accent/40 hover:text-accent"
                >
                  Growth 포트폴리오
                </a>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-sm font-semibold text-foreground">
                마케팅 현장에서 검증한 PM 역량
              </h3>
              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                {profile.jdHighlights.map((item, i) => (
                  <div
                    key={item.label}
                    className="card-elevated rounded-xl p-4"
                    style={{
                      borderLeftWidth: "3px",
                      borderLeftColor: [
                        "#2563eb",
                        "#059669",
                        "#7c3aed",
                        "#d97706",
                        "#0891b2",
                        "#e11d48",
                      ][i % 6],
                    }}
                  >
                    <dt className="text-sm font-semibold">{item.label}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {profile.keywords.map((kw) => (
                <span key={kw} className="pill text-muted">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
