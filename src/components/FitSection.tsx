"use client";

import Link from "next/link";
import { fitEntries } from "@/data/fit";
import { getProjectVisual } from "@/lib/project-visuals";
import Section from "./Section";

type Props = { alt?: boolean };

export default function FitSection({ alt }: Props) {
  return (
    <Section
      id="fit"
      eyebrow="APS Fit"
      title="Problem Solver Fit"
      subtitle="레브잇 APS(Associate Problem Solver) 자격요건과 실제 프로젝트 경험의 매핑"
      alt={alt}
      wide
    >
      <div className="grid gap-4 md:grid-cols-2">
        {fitEntries.map((entry, i) => {
          const visual = getProjectVisual(entry.id);
          return (
            <div
              key={entry.id}
              className="card-elevated overflow-hidden rounded-sm"
              style={{ borderLeft: `2px solid ${visual.accent}` }}
            >
              <div className="flex items-center gap-3 border-b border-border bg-surface/50 px-5 py-3">
                <span className="font-[family-name:var(--font-metric)] text-sm font-semibold tabular-nums text-accent">
                  {visual.code}
                </span>
                <div>
                  <p className="desk-label">Fit {i + 1}</p>
                  <h3 className="font-semibold leading-snug">
                    {entry.requirement}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm leading-relaxed text-muted">
                  {entry.description}
                </p>
                <div className="mt-4 rounded-lg bg-accent/5 p-3">
                  <Link
                    href={`/work/${entry.projectSlug}`}
                    className="text-sm font-semibold text-accent hover:underline"
                  >
                    {entry.projectTitle} →
                  </Link>
                  <p className="mt-1 text-xs text-muted">{entry.evidence}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
