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
      className={`relative overflow-hidden bg-gradient-to-br ${visual.gradient} ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.35),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,rgba(0,0,0,0.2),transparent_50%)]" />
      <div
        className={`relative flex items-center justify-center font-semibold text-white/90 ${
          compact ? "min-h-[100px] text-3xl" : "min-h-[140px] text-5xl md:min-h-[160px] md:text-6xl"
        }`}
      >
        <span className="drop-shadow-md">{visual.icon}</span>
      </div>
      {badge && (
        <span className="absolute right-3 top-3 rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
          {badge}
        </span>
      )}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/25 to-transparent" />
    </div>
  );
}
