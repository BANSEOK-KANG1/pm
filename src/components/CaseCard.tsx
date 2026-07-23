"use client";

import Link from "next/link";
import { ProjectCase } from "@/data/projects";
import VisualCover from "./VisualCover";

export default function CaseCard({ project }: { project: ProjectCase; index: number }) {
  return (
    <article className="card-elevated group flex flex-col overflow-hidden rounded-sm">
      <VisualCover id={project.slug} className="rounded-none" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="pill !normal-case !tracking-normal">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="mt-3 text-[1.05rem] font-semibold leading-snug tracking-tight group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        {project.metrics && (
          <div className="mt-4 grid grid-cols-3 gap-px border border-border bg-border">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-card px-2 py-2.5 text-center">
                <p className="metric-num text-sm font-semibold text-foreground">
                  {m.value}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-metric)] text-[9px] uppercase tracking-[0.08em] text-muted">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm">
          <Link
            href={`/work/${project.slug}/`}
            className="font-semibold text-accent hover:underline"
          >
            상세 보기 →
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-metric)] text-xs uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
            >
              Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
