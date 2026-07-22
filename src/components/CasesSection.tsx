"use client";

import Link from "next/link";
import { getFeaturedProjects } from "@/data/projects";
import CaseCard from "./CaseCard";
import Section from "./Section";

type Props = { alt?: boolean };

export default function CasesSection({ alt }: Props) {
  const featured = getFeaturedProjects();

  return (
    <Section
      id="cases"
      eyebrow="Case Studies"
      title="Featured Cases"
      subtitle="문제 정의 → 가설 → 실험/검증 → 결과. 각 프로젝트의 PM 사고 과정."
      alt={alt}
      wide
    >
      <div className="mb-6 flex justify-end">
        <Link
          href="/work/"
          className="text-sm font-semibold text-accent hover:underline"
        >
          Work Archive 전체 보기 →
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((project, i) => (
          <CaseCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
