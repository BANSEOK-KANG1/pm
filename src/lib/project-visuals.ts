export type ProjectVisual = {
  gradient: string;
  icon: string;
  accent: string;
};

const visuals: Record<string, ProjectVisual> = {
  "day-anchor": {
    gradient: "from-violet-600 via-purple-500 to-indigo-600",
    icon: "📅",
    accent: "#7c3aed",
  },
  "growth-analytics-hub": {
    gradient: "from-sky-500 via-blue-500 to-indigo-600",
    icon: "📊",
    accent: "#2563eb",
  },
  "pm-portfolio": {
    gradient: "from-slate-700 via-slate-600 to-blue-700",
    icon: "✦",
    accent: "#475569",
  },
  "yt-trend": {
    gradient: "from-red-500 via-rose-500 to-orange-500",
    icon: "▶",
    accent: "#e11d48",
  },
  "kpop-ab-lab": {
    gradient: "from-fuchsia-500 via-pink-500 to-violet-600",
    icon: "🎵",
    accent: "#c026d3",
  },
  "olist-dashboard": {
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    icon: "🛒",
    accent: "#059669",
  },
  "trend-review-analysis": {
    gradient: "from-amber-500 via-orange-500 to-red-500",
    icon: "📈",
    accent: "#d97706",
  },
  "olist-ecommerce": {
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    icon: "🛒",
    accent: "#059669",
  },
  "kpop-ab-lab-case": {
    gradient: "from-fuchsia-500 via-pink-500 to-violet-600",
    icon: "🎵",
    accent: "#c026d3",
  },
  structure: {
    gradient: "from-blue-500 to-indigo-600",
    icon: "◎",
    accent: "#2563eb",
  },
  direction: {
    gradient: "from-emerald-500 to-teal-600",
    icon: "→",
    accent: "#059669",
  },
  execution: {
    gradient: "from-violet-500 to-purple-600",
    icon: "⚡",
    accent: "#7c3aed",
  },
  resilience: {
    gradient: "from-orange-500 to-amber-600",
    icon: "↻",
    accent: "#ea580c",
  },
  marketing: {
    gradient: "from-rose-500 to-pink-600",
    icon: "◎",
    accent: "#e11d48",
  },
  data: {
    gradient: "from-blue-500 to-cyan-600",
    icon: "◈",
    accent: "#0284c7",
  },
  "app-dev": {
    gradient: "from-violet-500 to-indigo-600",
    icon: "◆",
    accent: "#7c3aed",
  },
  api: {
    gradient: "from-cyan-500 to-teal-600",
    icon: "⇄",
    accent: "#0891b2",
  },
  collab: {
    gradient: "from-amber-500 to-orange-600",
    icon: "✦",
    accent: "#d97706",
  },
};

const fallback: ProjectVisual = {
  gradient: "from-slate-500 to-slate-700",
  icon: "◆",
  accent: "#64748b",
};

export function getProjectVisual(id: string): ProjectVisual {
  return visuals[id] ?? fallback;
}
