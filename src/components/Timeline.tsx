"use client";

import { experienceTimeline } from "@/data/experience";
import Section from "./Section";

const categoryColors: Record<string, string> = {
  "Performance Marketing": "#e11d48",
  "Tracking & Measurement": "#2563eb",
  "App Growth Funnel": "#059669",
  "App & API Build": "#7c3aed",
  "Personal Project": "#d97706",
};

type Props = { alt?: boolean };

export default function Timeline({ alt }: Props) {
  return (
    <Section
      id="experience"
      eyebrow="Career"
      title="Experience"
      subtitle="퍼포먼스마케팅 실무와 개인 프로젝트 경험"
      alt={alt}
    >
      <div className="relative space-y-6 pl-2">
        <div className="absolute bottom-0 left-[11px] top-2 w-px bg-gradient-to-b from-accent via-border to-transparent" />

        {experienceTimeline.map((entry, i) => {
          const color = categoryColors[entry.category] ?? "#64748b";
          const isHighlight = entry.category === "App & API Build";

          return (
            <div
              key={`${entry.title}-${i}`}
              className={`relative pl-10 ${isHighlight ? "card-elevated rounded-2xl p-5 pl-14" : ""}`}
              style={
                isHighlight
                  ? { borderLeft: `4px solid ${color}` }
                  : undefined
              }
            >
              <span
                className="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-background text-[10px] font-bold text-white shadow-sm"
                style={{
                  backgroundColor: color,
                  left: isHighlight ? "1.25rem" : "0",
                }}
              >
                {i + 1}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white"
                  style={{ backgroundColor: color }}
                >
                  {entry.category}
                </span>
                <span className="text-xs font-medium text-accent">
                  {entry.period}
                </span>
              </div>

              <h3 className="mt-2 font-semibold leading-snug">{entry.title}</h3>
              {entry.company && (
                <p className="text-sm text-muted">{entry.company}</p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {entry.description}
              </p>
              {entry.bullets && (
                <ul className="mt-3 space-y-1.5 rounded-lg bg-surface p-3">
                  {entry.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-2 text-sm text-muted before:text-accent before:content-['→']"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}
