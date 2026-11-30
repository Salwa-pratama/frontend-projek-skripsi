import { apiClient } from '@/lib/api-client';
import type { PomodoroAction, SystemStatus } from '../types/companion.types';

export const companionService = {
  async getStatus(): Promise<SystemStatus> {
    const { data } = await apiClient.get<SystemStatus>('/api/status');
    return data;
  },

  async pomodoroAction(action: PomodoroAction): Promise<void> {
    await apiClient.post(`/api/pomodoro/${action}`);
  },

  async notifyQuestPassed(): Promise<void> {
    await apiClient.post('/api/pomodoro/quest_passed');
  },
};
