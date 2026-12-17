import { internalClient } from "@/lib/api-client";
import type {
  DailyQuestsResponse,
  UIDailyQuest,
  UIDailyQuests,
} from "../types/daily-quests.types";

function transformDailyQuests(data: DailyQuestsResponse): UIDailyQuests {
  const quests: UIDailyQuest[] = data.quests.map((quest) => ({
    slug: quest.slug,
    title: quest.title,
    doneToday: quest.done_today,
    passed: quest.passed,
  }));
  return { quests };
}

export const dailyQuestsService = {
  async getDailyQuests(): Promise<UIDailyQuests> {
    const { data } =
      await internalClient.get<DailyQuestsResponse>("/daily-quests");
    return transformDailyQuests(data);
  },
};
