/** Tipe data autentikasi — sinkron dengan schema backend (Flask + SQLAlchemy). */

export type UserRole = "student" | "admin";

export interface User {
  id: number;
  npm: string | null; // nullable untuk admin
  email: string;
  name: string;
  kelas: string | null; // nullable untuk admin
  role: UserRole;
  isActive: boolean;
  createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

/** Payload registrasi mahasiswa */
export interface RegisterInput {
  npm: string; // 8-12 digit, unique
  email: string; // unique
  name: string; // nama lengkap
  kelas: string; // required
  password: string; // min 8 karakter
}

/** Payload login — identifier bisa email atau NPM */
export interface LoginInput {
  identifier: string; // email atau NPM
  password: string;
}

/** Response login/register */
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: "Bearer";
  expiresIn: number; // detik (access token)
}

/** Response GET /auth/me (sama dengan User) */
export type MeResponse = User;

/** Error response dari backend */
export interface AuthError {
  error: string;
  message?: string;
  statusCode: number;
}

/** NPM validation regex: 8-12 digit */
export const NPM_PATTERN = /^\d{8,12}$/;

/** Password min length */
export const PASSWORD_MIN_LENGTH = 8;

/** Auth keys for React Query */
export const authKeys = {
  all: ["auth"] as const,
  me: () => [...authKeys.all, "me"] as const,
  session: () => [...authKeys.all, "session"] as const,
} as const;
