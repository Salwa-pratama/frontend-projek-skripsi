import { internalClient } from "@/lib/api-client";
import type {
  ActivityResponse,
  UIActivity,
  UIActivityWeek,
} from "../types/activity.types";
import { getIntensity } from "../types/activity.types";

function transformActivity(data: ActivityResponse): UIActivity {
  const weeks: UIActivityWeek[] = data.weeks.map((week) =>
    week.map((cell) => ({
      date: cell.date,
      count: cell.count,
      intensity: getIntensity(cell.count),
    })),
  );
  return { weeks };
}

export const activityService = {
  async getActivity(weeks = 4): Promise<UIActivity> {
    const { data } = await internalClient.get<ActivityResponse>(
      `/activity?weeks=${weeks}`,
    );
    return transformActivity(data);
  },
};
