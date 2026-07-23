export type ProjectVisual = {
  code: string;
  label: string;
  accent: string;
};

const visuals: Record<string, ProjectVisual> = {
  "day-anchor": { code: "01", label: "PRODUCT", accent: "#0b7a6f" },
  "growth-analytics-hub": { code: "02", label: "ANALYTICS", accent: "#0b7a6f" },
  "pm-portfolio": { code: "03", label: "PORTFOLIO", accent: "#5c6570" },
  "yt-trend": { code: "04", label: "CONTENT", accent: "#0b7a6f" },
  "kpop-ab-lab": { code: "05", label: "EXPERIMENT", accent: "#0b7a6f" },
  "olist-dashboard": { code: "06", label: "COMMERCE", accent: "#0b7a6f" },
  "trend-review-analysis": { code: "07", label: "QUALITY", accent: "#0b7a6f" },
  "olist-ecommerce": { code: "08", label: "COMMERCE", accent: "#0b7a6f" },
  "kpop-ab-lab-case": { code: "05", label: "EXPERIMENT", accent: "#0b7a6f" },
  "growth-portfolio": { code: "09", label: "GROWTH", accent: "#0b7a6f" },
  structure: { code: "S1", label: "STRUCTURE", accent: "#0b7a6f" },
  direction: { code: "S2", label: "DIRECTION", accent: "#0b7a6f" },
  execution: { code: "S3", label: "EXECUTION", accent: "#0b7a6f" },
  resilience: { code: "S4", label: "RESILIENCE", accent: "#5c6570" },
  marketing: { code: "M1", label: "MARKETING", accent: "#0b7a6f" },
  data: { code: "D1", label: "DATA", accent: "#0b7a6f" },
  "app-dev": { code: "A1", label: "APP", accent: "#0b7a6f" },
  api: { code: "A2", label: "API", accent: "#0b7a6f" },
  collab: { code: "C1", label: "COLLAB", accent: "#5c6570" },
};

const fallback: ProjectVisual = {
  code: "--",
  label: "CASE",
  accent: "#0b7a6f",
};

export function getProjectVisual(id: string): ProjectVisual {
  return visuals[id] ?? fallback;
}
