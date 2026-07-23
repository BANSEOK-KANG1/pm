"use client";

import { getProjectVisual } from "@/lib/project-visuals";

type Props = {
  id: string;
  badge?: string;
  className?: string;
  compact?: boolean;
};

export default function VisualCover({
  id,
  badge,
  className = "",
  compact = false,
}: Props) {
  const visual = getProjectVisual(id);

  return (
    <div
      className={`relative overflow-hidden border-b border-border bg-foreground text-background ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className={`relative flex flex-col justify-between ${
          compact ? "min-h-[96px] p-4" : "min-h-[132px] p-5 md:min-h-[148px] md:p-6"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="desk-label !text-background/55">{visual.label}</span>
          {badge && (
            <span className="border border-background/25 px-2 py-0.5 font-[family-name:var(--font-metric)] text-[10px] uppercase tracking-[0.12em] text-background/70">
              {badge}
            </span>
          )}
        </div>
        <p
          className={`font-[family-name:var(--font-metric)] font-semibold tabular-nums tracking-tight text-background ${
            compact ? "text-3xl" : "text-4xl md:text-5xl"
          }`}
          style={{ color: "inherit" }}
        >
          <span style={{ color: visual.accent === "#0b7a6f" ? "#5eead4" : "#cbd5e1" }}>
            {visual.code}
          </span>
        </p>
      </div>
    </div>
  );
}
