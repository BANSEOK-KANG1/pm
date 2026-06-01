"use client";

import { experienceTimeline } from "@/data/experience";
import Section from "./Section";

type Props = { alt?: boolean };

export default function Timeline({ alt }: Props) {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="퍼포먼스마케팅 실무와 개인 프로젝트 경험"
      alt={alt}
    >
      <div className="space-y-8 border-l border-border pl-6">
        {experienceTimeline.map((entry, i) => (
          <div key={`${entry.title}-${i}`} className="relative">
            <span className="absolute -left-[calc(1.5rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
            <p className="text-xs font-medium text-accent">{entry.period}</p>
            <p className="text-xs text-muted">{entry.category}</p>
            <h3 className="mt-1 font-medium">{entry.title}</h3>
            {entry.company && (
              <p className="text-sm text-muted">{entry.company}</p>
            )}
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {entry.description}
            </p>
            {entry.bullets && (
              <ul className="mt-2 space-y-1">
                {entry.bullets.map((b) => (
                  <li key={b} className="text-sm text-muted">
                    · {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
