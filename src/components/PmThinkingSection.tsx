"use client";

import {
  pmPrinciples,
  communicationStyles,
  workingApproach,
} from "@/data/pm-thinking";
import Section from "./Section";

const principleColors = ["#2563eb", "#059669", "#7c3aed", "#ea580c"];

type Props = { alt?: boolean };

export default function PmThinkingSection({ alt }: Props) {
  return (
    <Section
      id="thinking"
      eyebrow="How I Work"
      title="PM 사고 & 의사소통"
      subtitle="문제 정의, 지표 해석, 팀 간 언어 정렬 — 제가 일하는 방식"
      alt={alt}
      wide
    >
      <div className="card-elevated rounded-2xl border-l-4 border-l-accent p-6 md:p-8">
        <h3 className="text-lg font-semibold">{workingApproach.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
          {workingApproach.summary}
        </p>
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {workingApproach.bullets.map((b) => (
            <li
              key={b}
              className="flex gap-2 rounded-lg bg-surface px-3 py-2.5 text-sm text-muted"
            >
              <span className="font-bold text-accent">→</span>
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-semibold">PM 원칙 4가지</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {pmPrinciples.map((p, i) => (
            <div
              key={p.title}
              className="card-elevated rounded-2xl p-5"
              style={{ borderTop: `3px solid ${principleColors[i]}` }}
            >
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white"
                style={{ backgroundColor: principleColors[i] }}
              >
                {i + 1}
              </span>
              <h4 className="mt-3 font-semibold">{p.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
              <p className="mt-3 rounded-lg bg-surface px-3 py-2 text-xs leading-relaxed text-muted">
                <span className="font-semibold text-foreground/80">사례</span>
                {" — "}
                {p.example}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-semibold">의사소통 방식</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {communicationStyles.map((c) => (
            <div key={c.title} className="card-elevated rounded-2xl p-5">
              <h4 className="font-semibold text-accent">{c.title}</h4>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="rounded-lg bg-surface p-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                    상황
                  </dt>
                  <dd className="mt-1 text-muted">{c.when}</dd>
                </div>
                <div className="rounded-lg bg-surface p-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-wide text-muted">
                    방법
                  </dt>
                  <dd className="mt-1 text-muted">{c.how}</dd>
                </div>
                <div className="rounded-lg bg-accent/5 p-3">
                  <dt className="text-[10px] font-semibold uppercase tracking-wide text-accent">
                    결과
                  </dt>
                  <dd className="mt-1 text-muted">{c.outcome}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
