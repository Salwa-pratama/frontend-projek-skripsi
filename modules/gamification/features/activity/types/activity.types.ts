/** Activity heatmap cell from backend. */
export interface ActivityCellResponse {
  date: string; // YYYY-MM-DD
  count: number;
}

/** Activity week (7 days, Monday-Sunday). */
export type ActivityWeekResponse = ActivityCellResponse[];

/** Activity response from backend `/gamification/activity`. */
export interface ActivityResponse {
  weeks: ActivityWeekResponse[];
}

/** UI-friendly activity cell. */
export interface UIActivityCell {
  date: string;
  count: number;
  intensity: "none" | "low" | "medium" | "high" | "mastery";
}

/** UI-friendly activity week. */
export type UIActivityWeek = UIActivityCell[];

/** UI-friendly activity response. */
export interface UIActivity {
  weeks: UIActivityWeek[];
}

/** Map count to intensity level. */
export function getIntensity(count: number): UIActivityCell["intensity"] {
  if (count === 0) return "none";
  if (count <= 2) return "low";
  if (count <= 5) return "medium";
  if (count <= 9) return "high";
  return "mastery";
}

/** Intensity styles for heatmap cells. */
export const intensityStyles: Record<UIActivityCell["intensity"], string> = {
  none: "bg-surface-container-high/60",
  low: "bg-tertiary/40",
  medium: "bg-tertiary/70",
  high: "bg-tertiary",
  mastery: "bg-secondary shadow-[0_0_10px_rgba(239,197,43,0.5)]",
};
