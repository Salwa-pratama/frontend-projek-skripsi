/** Daily quest from backend `/gamification/daily-quests`. */
export interface DailyQuestResponse {
  slug: string;
  title: string;
  done_today: boolean;
  passed: boolean;
}

/** Daily quests response from backend. */
export interface DailyQuestsResponse {
  quests: DailyQuestResponse[];
}

/** UI-friendly daily quest. */
export interface UIDailyQuest {
  slug: string;
  title: string;
  doneToday: boolean;
  passed: boolean;
}

/** UI-friendly daily quests response. */
export interface UIDailyQuests {
  quests: UIDailyQuest[];
}
