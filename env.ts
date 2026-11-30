import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

/**
 * Validasi environment variable terpusat.
 * Hanya variabel NEXT_PUBLIC_* yang boleh dipakai di client.
 */
export const env = createEnv({
  client: {
    NEXT_PUBLIC_APP_NAME: z.string().default('PyJourney'),
    NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
    NEXT_PUBLIC_API_URL: z.string().url().default('http://localhost:5000'),
  },
  runtimeEnv: {
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
