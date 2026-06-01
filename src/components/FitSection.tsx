"use client";

import Link from "next/link";
import { fitEntries } from "@/data/fit";
import Section from "./Section";

type Props = { alt?: boolean };

export default function FitSection({ alt }: Props) {
  return (
    <Section
      id="fit"
      title="Problem Solver Fit"
      subtitle="레브잇 APS(Associate Problem Solver) 자격요건과 실제 프로젝트 경험의 매핑"
      alt={alt}
    >
      <div className="divide-y divide-border rounded-lg border border-border">
        {fitEntries.map((entry, i) => (
          <div key={entry.id} className="px-5 py-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-xs font-semibold text-accent">
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="font-medium leading-snug">
                  {entry.requirement}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {entry.description}
                </p>
                <div className="mt-3 text-sm">
                  <Link
                    href={`/work/${entry.projectSlug}`}
                    className="font-medium text-accent hover:underline"
                  >
                    {entry.projectTitle}
                  </Link>
                  <p className="mt-1 text-xs text-muted">{entry.evidence}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
