"use client";

import {
  aiTools,
  aiWorkflows,
  futureCapabilities,
  aiSummary,
} from "@/data/ai-workflow";
import Section from "./Section";

const workflowColors = ["#2563eb", "#7c3aed", "#059669"];

type Props = { alt?: boolean };

export default function AiWorkflowSection({ alt }: Props) {
  return (
    <Section
      id="ai"
      eyebrow="AI-Augmented PM"
      title="AI · LLM 활용 & 앞으로 할 수 있는 일"
      subtitle="생각과 실행 사이의 간격을 줄이는 AI 워크플로우"
      alt={alt}
      wide
    >
      <div className="card-elevated rounded-2xl bg-gradient-to-br from-accent/5 via-transparent to-violet-500/5 p-6 md:p-8">
        <p className="text-sm leading-relaxed text-muted md:text-base">
          {aiSummary}
        </p>
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-semibold">사용 중인 AI 도구</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {aiTools.map((tool) => (
            <div key={tool.name} className="card-elevated rounded-2xl p-5">
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-semibold">{tool.name}</h4>
                <span className="shrink-0 rounded-full bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-600 dark:text-violet-400">
                  {tool.category}
                </span>
              </div>
              <ul className="mt-3 space-y-1.5">
                {tool.useCases.map((uc) => (
                  <li
                    key={uc}
                    className="flex gap-2 text-sm text-muted before:font-bold before:text-accent before:content-['·']"
                  >
                    {uc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-semibold">AI 워크플로우 3가지</h3>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {aiWorkflows.map((wf, i) => (
            <div
              key={wf.title}
              className="card-elevated flex flex-col rounded-2xl p-5"
              style={{ borderTop: `3px solid ${workflowColors[i]}` }}
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: workflowColors[i] }}
              >
                {i + 1}
              </span>
              <h4 className="mt-3 font-semibold leading-snug">{wf.title}</h4>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {wf.description}
              </p>
              <p className="mt-3 text-xs text-muted">{wf.tools.join(" · ")}</p>
              <ul className="mt-3 space-y-1 border-t border-border pt-3">
                {wf.deliverables.map((d) => (
                  <li key={d} className="text-xs text-muted">
                    → {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="text-sm font-semibold">앞으로 AI로 할 수 있는 업무</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {futureCapabilities.map((cap) => (
            <div key={cap.area} className="card-elevated rounded-xl p-4">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-accent">
                {cap.area}
              </span>
              <h4 className="mt-1 font-semibold leading-snug">{cap.what}</h4>
              <p className="mt-2 text-sm text-muted">{cap.how}</p>
              <p className="mt-2 rounded-lg bg-surface px-3 py-2 text-xs text-muted">
                {cap.example}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
