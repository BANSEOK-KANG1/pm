"use client";

import Link from "next/link";
import { ProjectCase } from "@/data/projects";

export default function CaseDetail({ project }: { project: ProjectCase }) {
  return (
    <article>
      <div className="mb-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-surface px-2.5 py-0.5 text-xs text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg text-muted leading-relaxed">{project.summary}</p>

      {project.metrics && (
        <div className="mt-8 flex flex-wrap gap-6 rounded-xl border border-border bg-card p-6">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <p className="text-2xl font-bold text-accent">{m.value}</p>
              <p className="text-sm text-muted">{m.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 space-y-8">
        <Block title="문제 정의" content={project.problem} />
        <Block title="가설" items={project.hypothesis} />
        <Block title="방법 / 실험" items={project.method} />
        <Block title="결과" items={project.results} />
        <Block title="의사결정" content={project.decision} />
        <Block title="배운 점" items={project.learnings} />
      </div>

      <div className="mt-12 flex flex-wrap gap-4 border-t border-border pt-8">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-surface"
          >
            GitHub →
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Live Demo →
          </a>
        )}
        <Link
          href="/#cases"
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted transition-colors hover:text-foreground"
        >
          ← 모든 케이스
        </Link>
      </div>
    </article>
  );
}

function Block({
  title,
  content,
  items,
}: {
  title: string;
  content?: string;
  items?: string[];
}) {
  return (
    <div>
      <h2 className="mb-3 text-lg font-semibold">{title}</h2>
      {content && (
        <p className="text-muted leading-relaxed">{content}</p>
      )}
      {items && (
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2 text-muted leading-relaxed">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
