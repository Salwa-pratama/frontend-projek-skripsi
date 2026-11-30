'use client';

import { useQuery } from '@tanstack/react-query';
import { profileService } from '../../services/profile.service';
import { profileKeys } from '../profile.keys';

/** Profil gamifikasi; polling ringan 2 detik agar XP/koin ikut update. */
export function useProfile() {
  return useQuery({
    queryKey: profileKeys.all,
    queryFn: profileService.getProfile,
    refetchInterval: 2_000,
    retry: 0,
  });
}
