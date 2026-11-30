import { apiClient } from '@/lib/api-client';
import type { UserProfileResponse } from '../types/profile.types';

export const profileService = {
  async getProfile(): Promise<UserProfileResponse> {
    const { data } = await apiClient.get<UserProfileResponse>('/api/user/profile');
    return data;
  },
};
