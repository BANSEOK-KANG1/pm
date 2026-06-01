"use client";

import Link from "next/link";
import { ProjectCase } from "@/data/projects";

export default function CaseCard({
  project,
}: {
  project: ProjectCase;
  index: number;
}) {
  return (
    <article className="px-5 py-5">
      <div className="mb-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
        {project.tags.slice(0, 3).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      <h3 className="font-medium leading-snug">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>

      {project.metrics && (
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <span className="font-semibold text-foreground">{m.value}</span>
              <span className="ml-1.5 text-muted">{m.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center gap-4 text-sm">
        <Link
          href={`/work/${project.slug}`}
          className="font-medium text-accent hover:underline"
        >
          상세 보기
        </Link>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors hover:text-foreground"
          >
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}
