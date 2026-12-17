/** Hearts response from backend `/gamification/hearts`. */
export interface HeartsResponse {
  hearts: number;
  max_hearts: number;
  next_refill_at: string | null;
  unlimited_until: string | null;
}

/** UI-friendly hearts state. */
export interface UIHearts {
  hearts: number;
  max_hearts: number;
  next_refill_at: string | null;
  unlimited_until: string | null;
  is_unlimited: boolean;
  is_full: boolean;
  time_until_refill: number | null; // milliseconds
}
