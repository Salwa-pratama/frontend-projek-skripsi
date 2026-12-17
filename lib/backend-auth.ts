/**
 * Normalisasi respons auth backend Flask (snake_case + envelope) ke bentuk
 * yang dipakai frontend (camelCase, datar).
 *
 * Backend: { success, data: { access_token, refresh_token, expires_in, user } }
 * Frontend: { accessToken, refreshToken, tokenType, expiresIn }
 */

import axios, { AxiosError, type AxiosInstance } from "axios";
import { env } from "@/env";

type Raw = Record<string, unknown>;

/**
 * URL backend untuk route handler server-side.
 * Di devcontainer, `localhost:5000` milik container frontend sendiri, bukan
 * host tempat API Flask berjalan — pakai INTERNAL_API_URL.
 */
export function backendBaseUrl(): string {
  return (process.env.INTERNAL_API_URL || env.NEXT_PUBLIC_API_URL).replace(
    /\/$/,
    "",
  );
}

/**
 * Axios instance khusus untuk panggilan server-side (route handlers) ke backend Flask.
 * Menggunakan INTERNAL_API_URL sebagai baseURL agar bisa diakses dari dalam devcontainer.
 */
function createServerClient(): AxiosInstance {
  const baseURL = backendBaseUrl();
  const instance = axios.create({
    baseURL,
    timeout: 30_000,
    headers: { "Content-Type": "application/json" },
  });

  if (process.env.NODE_ENV === "development") {
    instance.interceptors.request.use((config) => {
      console.log(
        `🚀 [SERVER] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
      );
      return config;
    });

    instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error(
          `❌ [SERVER] ${error.config?.method?.toUpperCase()} ${error.config?.url} → ${error.response?.status ?? "network error"}`,
        );
        return Promise.reject(error);
      },
    );
  }

  return instance;
}

/** Server-side axios client untuk backend Flask (route handlers). */
export const serverApiClient = createServerClient();

function unwrap(payload: unknown): Raw {
  if (payload && typeof payload === "object" && "data" in payload) {
    const inner = (payload as Raw).data;
    if (inner && typeof inner === "object") return inner as Raw;
  }
  return (payload as Raw) ?? {};
}

export interface NormalizedTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: "Bearer";
  expiresIn: number;
  user: NormalizedUser | null;
}

export interface NormalizedUser {
  id: number;
  npm: string | null;
  email: string;
  name: string;
  kelas: string | null;
  role: "student" | "admin";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export function normalizeTokens(payload: unknown): NormalizedTokens {
  const data = unwrap(payload);
  return {
    accessToken: (data.access_token ?? data.accessToken ?? "") as string,
    refreshToken: (data.refresh_token ?? data.refreshToken ?? "") as string,
    tokenType: "Bearer",
    expiresIn: (data.expires_in ?? data.expiresIn ?? 900) as number,
    user: data.user ? normalizeUser(data.user) : null,
  };
}

export function normalizeUser(payload: unknown): NormalizedUser {
  const data = unwrap(payload);
  return {
    id: data.id as number,
    npm: (data.npm ?? null) as string | null,
    email: data.email as string,
    name: data.name as string,
    kelas: (data.kelas ?? null) as string | null,
    role: (data.role ?? "student") as "student" | "admin",
    isActive: Boolean(data.is_active ?? data.isActive ?? true),
    createdAt: (data.created_at ?? data.createdAt ?? "") as string,
    updatedAt: (data.updated_at ??
      data.updatedAt ??
      data.created_at ??
      data.createdAt ??
      "") as string,
  };
}

/** Ambil pesan error dari envelope error backend Flask. */
export function backendErrorMessage(payload: unknown): string | undefined {
  if (!payload || typeof payload !== "object") return undefined;
  const error = (payload as Raw).error;
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const message = (error as Raw).message;
    if (typeof message === "string") return message;
    const details = (error as Raw).details;
    if (details && typeof details === "object") {
      return Object.values(details as Raw)
        .flat()
        .filter((item): item is string => typeof item === "string")
        .join(", ");
    }
  }
  const message = (payload as Raw).message;
  return typeof message === "string" ? message : undefined;
}
