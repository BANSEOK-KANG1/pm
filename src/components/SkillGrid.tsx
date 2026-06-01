"use client";

import { skillGroups } from "@/data/skills";
import Section from "./Section";

type Props = { alt?: boolean };

export default function SkillGrid({ alt }: Props) {
  return (
    <Section
      id="skills"
      title="Skills & Tools"
      subtitle="데이터 분석, 제품 개발, 그로스 마케팅, 협업 도구"
      alt={alt}
    >
      <div className="grid divide-x divide-y divide-border rounded-lg border border-border sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.category} className="px-5 py-4">
            <h3 className="text-sm font-semibold">{group.category}</h3>
            <ul className="mt-3 space-y-1.5">
              {group.items.map((item) => (
                <li key={item} className="text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
