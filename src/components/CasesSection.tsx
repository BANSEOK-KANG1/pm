"use client";

import { getFeaturedProjects } from "@/data/projects";
import CaseCard from "./CaseCard";
import Section from "./Section";

type Props = { alt?: boolean };

export default function CasesSection({ alt }: Props) {
  const featured = getFeaturedProjects();

  return (
    <Section
      id="cases"
      title="Featured Cases"
      subtitle="문제 정의 → 가설 → 실험/검증 → 결과. 각 프로젝트의 PM 사고 과정."
      alt={alt}
    >
      <div className="divide-y divide-border rounded-lg border border-border">
        {featured.map((project, i) => (
          <CaseCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
