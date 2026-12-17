"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth, useInvalidateAuth } from "@/modules/auth/hooks";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

type AuthGuardProps = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

/**
 * Client-side auth guard — cek validitas token via /auth/me.
 * Dipakai di layout `/home` sebagai lapisan tambahan di atas middleware.
 */
export function AuthGuard({ children, fallback = null }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { removeMeData } = useInvalidateAuth();

  const { data: user, isLoading, error, refetch } = useAuth(true);

  useEffect(() => {
    if (error) {
      // Error 401/Unauthorized — token invalid/expired
      const isAuthError =
        error.message.includes("401") ||
        error.message.includes("Unauthorized") ||
        error.message.includes("unauthenticated");

      if (isAuthError) {
        removeMeData();
        // Coba refresh token sekali
        refetch().then((result) => {
          if (result.isError) {
            // Refresh gagal → redirect ke login
            const loginUrl = new URL("/masuk", window.location.origin);
            loginUrl.searchParams.set("callbackUrl", pathname);
            router.push(loginUrl.toString());
          }
        });
      }
    }
  }, [error, pathname, refetch, removeMeData, router]);

  // Render loading state saat cek auth
  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-center">
          <svg
            className="h-10 w-10 animate-spin text-primary"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <p className="text-body-md text-on-surface-variant">
            Memverifikasi sesi...
          </p>
        </div>
      </div>
    );
  }

  // User tidak terautentikasi
  if (!user && !isLoading) {
    return (
      fallback ?? (
        <div className="flex h-full items-center justify-center">
          <div className="flex flex-col items-center gap-4 text-center p-6">
            <Icon
              name="lock"
              className="h-12 w-12 text-on-surface-variant/50"
            />
            <h2 className="text-headline-sm font-bold text-on-surface">
              Sesi Berakhir
            </h2>
            <p className="max-w-sm text-body-md text-on-surface-variant">
              Silakan masuk kembali untuk melanjutkan.
            </p>
            <Button
              onClick={() => {
                const loginUrl = new URL("/masuk", window.location.origin);
                loginUrl.searchParams.set("callbackUrl", pathname);
                router.push(loginUrl.toString());
              }}
              size="lg"
            >
              <Icon name="login" className="text-[20px]" />
              <span>Masuk Kembali</span>
            </Button>
          </div>
        </div>
      )
    );
  }

  return <>{children}</>;
}
