"use client";

import {
  pmPrinciples,
  communicationStyles,
  workingApproach,
} from "@/data/pm-thinking";
import Section from "./Section";

type Props = { alt?: boolean };

export default function PmThinkingSection({ alt }: Props) {
  return (
    <Section
      id="thinking"
      title="PM 사고 & 의사소통"
      subtitle="문제 정의, 지표 해석, 팀 간 언어 정렬 — 제가 일하는 방식"
      alt={alt}
    >
      <div className="rounded-lg border border-border p-5 md:p-6">
        <h3 className="font-semibold">{workingApproach.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {workingApproach.summary}
        </p>
        <ul className="mt-4 space-y-2">
          {workingApproach.bullets.map((b) => (
            <li key={b} className="flex gap-2 text-sm text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">PM 원칙 4가지</h3>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {pmPrinciples.map((p) => (
            <div key={p.title} className="px-5 py-4">
              <h4 className="font-medium">{p.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                <span className="font-medium text-foreground/80">사례</span>
                {" — "}
                {p.example}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">의사소통 방식</h3>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {communicationStyles.map((c) => (
            <div key={c.title} className="px-5 py-4">
              <h4 className="font-medium">{c.title}</h4>
              <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs text-muted">상황</dt>
                  <dd className="mt-1 text-muted">{c.when}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">방법</dt>
                  <dd className="mt-1 text-muted">{c.how}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">결과</dt>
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
