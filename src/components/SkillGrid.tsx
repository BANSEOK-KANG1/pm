"use client";

import { skillGroups } from "@/data/skills";
import { getProjectVisual } from "@/lib/project-visuals";
import Section from "./Section";

const categoryVisualId: Record<string, string> = {
  "마케팅 / 그로스": "marketing",
  "데이터 / 분석": "data",
  "제품 / 앱 개발": "app-dev",
  "API 연동": "api",
  "협업 / 도구": "collab",
};

type Props = { alt?: boolean };

export default function SkillGrid({ alt }: Props) {
  return (
    <Section
      id="skills"
      eyebrow="Toolkit"
      title="Skills & Tools"
      subtitle="데이터 분석, 제품 개발, 그로스 마케팅, 협업 도구"
      alt={alt}
      wide
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const visualId = categoryVisualId[group.category] ?? "collab";
          const visual = getProjectVisual(visualId);
          return (
            <div
              key={group.category}
              className="card-elevated overflow-hidden rounded-sm"
            >
              <div className="flex items-center gap-3 border-b border-border bg-foreground px-5 py-3 text-background">
                <span className="font-[family-name:var(--font-metric)] text-xs font-semibold tabular-nums text-teal-300">
                  {visual.code}
                </span>
                <h3 className="text-sm font-semibold">{group.category}</h3>
              </div>
              <ul className="space-y-2 p-5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm text-muted before:mt-2 before:h-1 before:w-1 before:shrink-0 before:bg-accent before:content-['']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
