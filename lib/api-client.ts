import axios, { AxiosError, type AxiosInstance } from "axios";
import { env } from "@/env";

const DEFAULT_TIMEOUT = 30_000;

function createClient(baseURL: string): AxiosInstance {
  const instance = axios.create({
    baseURL,
    timeout: DEFAULT_TIMEOUT,
    headers: { "Content-Type": "application/json" },
  });

  if (process.env.NODE_ENV === "development") {
    instance.interceptors.request.use((config) => {
      // Jangan log body: bisa berisi kode/kredensial pengguna.
      console.log(
        `🚀 ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
      );
      return config;
    });

    instance.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        console.error(
          `❌ ${error.config?.method?.toUpperCase()} ${error.config?.url} → ${error.response?.status ?? "network error"}`,
        );
        return Promise.reject(error);
      },
    );
  }

  return instance;
}

/** Backend FastAPI (gamifikasi, pomodoro, AI companion). */
export const apiClient = createClient(env.NEXT_PUBLIC_API_URL);

/** Route handler internal Next.js (`app/api/*`). */
export const internalClient = createClient("/api");
