"use client";

import Link from "next/link";
import { ProjectCase } from "@/data/projects";
import VisualCover from "./VisualCover";

export default function CaseDetail({ project }: { project: ProjectCase }) {
  return (
    <article>
      <VisualCover
        id={project.slug}
        className="mb-10 rounded-2xl shadow-lg"
      />

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent"
          >
            {tag}
          </span>
        ))}
      </div>

      <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
        {project.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        {project.summary}
      </p>

      {project.metrics && (
        <div className="mt-8 grid grid-cols-3 gap-3">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="card-elevated rounded-xl p-4 text-center"
            >
              <p className="text-2xl font-bold text-accent">{m.value}</p>
              <p className="mt-1 text-xs text-muted">{m.label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-10 space-y-6">
        <Block title="문제 정의" content={project.problem} />
        <Block title="가설" items={project.hypothesis} />
        <Block title="방법 / 실험" items={project.method} />
        <Block title="결과" items={project.results} />
        <Block title="의사결정" content={project.decision} highlight />
        <Block title="배운 점" items={project.learnings} />
      </div>

      <div className="mt-12 flex flex-wrap gap-3 border-t border-border pt-8">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill hover:border-accent/30 hover:text-accent"
          >
            GitHub →
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white shadow-md shadow-accent/20 hover:bg-accent/90"
          >
            Live Demo →
          </a>
        )}
        <Link
          href="/work/"
          className="pill text-muted hover:text-foreground"
        >
          ← Work Archive
        </Link>
      </div>
    </article>
  );
}

function Block({
  title,
  content,
  items,
  highlight = false,
}: {
  title: string;
  content?: string;
  items?: string[];
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-5 md:p-6 ${
        highlight
          ? "border border-accent/20 bg-accent/5"
          : "card-elevated"
      }`}
    >
      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
        <span className="section-accent-bar !h-5" aria-hidden />
        {title}
      </h2>
      {content && (
        <p className="leading-relaxed text-muted">{content}</p>
      )}
      {items && (
        <ul className="space-y-2">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex gap-2 leading-relaxed text-muted before:font-bold before:text-accent before:content-['→']"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
