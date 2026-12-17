import { internalClient } from "@/lib/api-client";
import type {
  RegisterInput,
  LoginInput,
  AuthTokens,
  MeResponse,
  AuthError,
} from "../types/auth.types";

/** Service autentikasi — memanggil Next.js route handlers (`/api/auth/*`) */
export const authService = {
  /** Registrasi mahasiswa baru */
  async register(input: RegisterInput): Promise<AuthTokens> {
    const { data } = await internalClient.post<AuthTokens>(
      "/auth/register",
      input,
    );
    return data;
  },

  /** Login dengan email atau NPM */
  async login(input: LoginInput): Promise<AuthTokens> {
    const { data } = await internalClient.post<AuthTokens>(
      "/auth/login",
      input,
    );
    return data;
  },

  /** Refresh access token pakai refresh token */
  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    const { data } = await internalClient.post<AuthTokens>(
      "/auth/refresh",
      {},
      {
        headers: {
          Authorization: `Bearer ${refreshToken}`,
        },
      },
    );
    return data;
  },

  /** Ambil profile user yang sedang login */
  async getMe(): Promise<MeResponse> {
    const { data } = await internalClient.get<MeResponse>("/auth/me");
    return data;
  },

  /** Logout (hapus refresh token di backend jika perlu) */
  async logout(): Promise<void> {
    await internalClient.post("/auth/logout");
  },
};

/** Helper untuk handle error response dari backend */
export function isAuthError(error: unknown): error is AuthError {
  return (
    typeof error === "object" &&
    error !== null &&
    "statusCode" in error &&
    "error" in error
  );
}

/** Extract error message dari berbagai tipe error */
export function getAuthErrorMessage(error: unknown): string {
  if (isAuthError(error)) {
    return error.message ?? error.error ?? "Terjadi kesalahan autentikasi";
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "Terjadi kesalahan tidak diketahui";
}
