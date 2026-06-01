"use client";

import Image from "next/image";
import { profile, getContactLinks } from "@/data/profile";
import { assetPath } from "@/lib/paths";

export default function Hero() {
  const contactLinks = getContactLinks();

  return (
    <section id="intro" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-16 md:min-h-[calc(100vh-4rem)] md:py-20">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(220px,260px)_minmax(0,1fr)] md:gap-12 lg:gap-14">
          {/* Left: Photo + basic info */}
          <aside className="mx-auto w-full max-w-[260px] md:sticky md:top-24 md:mx-0">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-border bg-surface">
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
          </aside>

          {/* Right: Contact + intro */}
          <div className="min-w-0">
            {/* Contact */}
            <div className="rounded-lg border border-border p-5 md:p-6">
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
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-5 text-sm">
                {contactLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className={
                      link.primary
                        ? "font-medium text-accent hover:underline"
                        : "text-muted transition-colors hover:text-foreground hover:underline"
                    }
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Headline & intro */}
            <div className="mt-8 md:mt-10">
              <p className="text-sm font-medium text-accent">
                PM Portfolio · Problem Solver Fit
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight md:text-3xl md:leading-tight">
                {profile.headline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-foreground/90 md:text-lg">
                {profile.oneLineIntro}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {profile.summary}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <a
                  href="#build"
                  className="font-medium text-accent hover:underline"
                >
                  직접 만든 앱 · API →
                </a>
                <a
                  href="https://day-anchor.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground hover:underline"
                >
                  Day Anchor Live
                </a>
                <a
                  href="https://growth-peter.streamlit.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-foreground hover:underline"
                >
                  Growth Hub Live
                </a>
              </div>
            </div>

            {/* JD highlights */}
            <div className="mt-10">
              <h3 className="text-sm font-semibold text-foreground">
                마케팅 현장에서 검증한 PM 역량
              </h3>
              <dl className="mt-5 divide-y divide-border rounded-lg border border-border">
                {profile.jdHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1 px-5 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
                  >
                    <dt className="text-sm font-medium">{item.label}</dt>
                    <dd className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Keywords */}
            <p className="mt-8 text-sm text-muted">
              {profile.keywords.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
