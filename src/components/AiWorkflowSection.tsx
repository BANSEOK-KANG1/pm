"use client";

import {
  aiTools,
  aiWorkflows,
  futureCapabilities,
  aiSummary,
} from "@/data/ai-workflow";
import Section from "./Section";

type Props = { alt?: boolean };

export default function AiWorkflowSection({ alt }: Props) {
  return (
    <Section
      id="ai"
      title="AI · LLM 활용 & 앞으로 할 수 있는 일"
      subtitle="생각과 실행 사이의 간격을 줄이는 AI 워크플로우"
      alt={alt}
    >
      <p className="-mt-4 text-sm leading-relaxed text-muted md:text-base">
        {aiSummary}
      </p>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">사용 중인 AI 도구</h3>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {aiTools.map((tool) => (
            <div key={tool.name} className="px-5 py-4">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="font-medium">{tool.name}</h4>
                <span className="text-xs text-muted">{tool.category}</span>
              </div>
              <ul className="mt-2 space-y-1">
                {tool.useCases.map((uc) => (
                  <li key={uc} className="text-sm text-muted">
                    · {uc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">AI 워크플로우 3가지</h3>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {aiWorkflows.map((wf) => (
            <div key={wf.title} className="px-5 py-4">
              <h4 className="font-medium">{wf.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {wf.description}
              </p>
              <p className="mt-2 text-xs text-muted">
                {wf.tools.join(" · ")}
              </p>
              <ul className="mt-3 space-y-1">
                {wf.deliverables.map((d) => (
                  <li key={d} className="text-sm text-muted">
                    → {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-semibold">
          앞으로 AI로 할 수 있는 업무
        </h3>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {futureCapabilities.map((cap) => (
            <div key={cap.area} className="px-5 py-4">
              <p className="text-xs text-muted">{cap.area}</p>
              <h4 className="mt-1 font-medium leading-snug">{cap.what}</h4>
              <p className="mt-1.5 text-sm text-muted">{cap.how}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {cap.example}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
