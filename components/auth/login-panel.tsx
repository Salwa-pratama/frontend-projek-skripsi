"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { AuthField } from "./auth-field";
import { AuthNotice } from "./auth-notice";
import { PasswordField } from "./password-field";
import { StreakBanner } from "./streak-banner";
import { useLogin } from "@/modules/auth/hooks";
import { useInvalidateAuth } from "@/modules/auth/hooks";
import { getAuthErrorMessage } from "@/modules/auth/services";

type LoginPanelProps = {
  pythonLabel: string;
  callbackUrl: string;
  router: ReturnType<typeof useRouter>;
};

/** Kartu login: brand crest, form email/NPM & password — v2 Lofi Pixel. */
export function LoginPanel({
  pythonLabel,
  callbackUrl,
  router,
}: LoginPanelProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const { mutateAsync: login } = useLogin();
  const { invalidateMe } = useInvalidateAuth();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    setIsLoading(true);
    setShowFeedback(true);

    const formData = new FormData(event.currentTarget);
    const identifier = formData.get("identifier") as string;
    const password = formData.get("password") as string;

    try {
      await login({ identifier, password });
      // Tokens handled by httpOnly cookies via backend
      invalidateMe();
      router.push(callbackUrl);
      router.refresh();
    } catch (error) {
      setNotice(getAuthErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="relative w-full max-w-[520px] mx-auto">
      {/* Ambient Pixel Glow Accents */}
      <div className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-secondary/10 blur-3xl" />

      {/* Streak Alert Banner (Pixel Callout) */}
      <StreakBanner />

      {/* Main Pixel Authentication Box */}
      <div className="relative bg-surface-container border-2 border-outline-variant p-6 sm:p-8 shadow-tactile-lg">
        {/* Mascot & Brand Crest */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="relative mb-3 flex items-center justify-center">
            <div className="w-16 h-16 bg-surface-container-lowest border-2 border-primary flex items-center justify-center shadow-tactile relative group">
              {/* Mini mascot terminal glyph */}
              <div className="w-12 h-12 bg-surface-container-lowest flex items-center justify-center">
                <Icon
                  name="terminal"
                  filled
                  className="text-[32px] text-primary"
                />
              </div>
              {/* Pixel Version Badge */}
              <div className="absolute -bottom-2 -right-2 bg-secondary text-on-secondary border-2 border-surface-container-lowest font-mono text-[10px] px-2 py-0.5 font-bold flex items-center gap-0.5">
                v{pythonLabel}
              </div>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest border border-outline-variant text-tertiary font-mono text-code-md mb-3">
            <span className="text-secondary">&gt;&gt;&gt;</span>
            <span className="tracking-wide">import pyjourney</span>
          </div>
          <h1 className="text-headline-lg font-black tracking-tight text-on-surface">
            Selamat Datang Kembali, Koder!
          </h1>
          <p className="font-mono text-body-md text-on-surface-variant mt-2 max-w-sm">
            Lanjutkan streak belajarmu dan taklukkan arena tantangan Python hari
            ini.
          </p>
        </div>

        {/* SSO Pixel Action Group */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {/* Google SSO */}
          <button
            type="button"
            disabled
            className="group relative w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-surface-container-lowest border-2 border-outline-variant text-on-surface font-mono text-body-sm shadow-tactile transition-all opacity-50 cursor-not-allowed"
            title="Google SSO belum tersedia"
          >
            <svg
              className="w-4 h-4 shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                fill="#EA4335"
              />
              <path
                d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5.1 3.7-8.9z"
                fill="#4285F4"
              />
              <path
                d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
                fill="#FBBC05"
              />
              <path
                d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"
                fill="#34A853"
              />
            </svg>
            <span>Google</span>
            <span className="absolute right-2 text-[10px] text-on-surface-variant">
              segera hadir
            </span>
          </button>

          {/* GitHub SSO */}
          <button
            type="button"
            disabled
            className="group relative w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-surface-container-lowest border-2 border-outline-variant text-on-surface font-mono text-body-sm shadow-tactile transition-all opacity-50 cursor-not-allowed"
            title="GitHub SSO belum tersedia"
          >
            <svg
              className="w-4 h-4 shrink-0 fill-current text-on-surface"
              viewBox="0 0 24 24"
            >
              <path
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                fillRule="evenodd"
              />
            </svg>
            <span>GitHub</span>
            <span className="absolute right-2 text-[10px] text-on-surface-variant">
              segera hadir
            </span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center mb-6">
          <div className="w-full h-px bg-outline-variant" />
          <span className="absolute px-3 bg-surface-container font-mono text-body-sm text-on-surface-variant uppercase tracking-wider">
            atau masuk dengan email
          </span>
        </div>

        {/* Interactive Form */}
        <form
          className="flex flex-col gap-4"
          id="loginForm"
          onSubmit={handleSubmit}
        >
          {/* Input: Email / NPM */}
          <AuthField
            label="Email atau NPM"
            icon="mail"
            id="login-identifier"
            name="identifier"
            type="text"
            placeholder="email@domain.com atau 12345678"
            autoComplete="username"
            hint="str"
            hintTone="secondary"
            required
          />

          {/* Input: Password */}
          <PasswordField
            id="login-password"
            name="password"
            label="Kata Sandi Enkripsi"
            hint="bytes"
            hintTone="secondary"
            placeholder="••••••••••••"
            autoComplete="current-password"
            minLength={8}
          />

          {/* Utility Row: Forgot Password */}
          <div className="flex items-center justify-between mt-1 text-body-sm">
            <button
              type="button"
              onClick={() => setNotice("Reset kata sandi belum tersedia.")}
              className="font-mono text-body-sm text-primary hover:text-primary hover:underline underline-offset-4 transition-colors"
            >
              Lupa Password?
            </button>
          </div>

          {/* Primary Pixel Action Button */}
          <div className="pt-2">
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="animate-spin mr-2">⏳</span>
                  <span>Mengompilasi Kredensial...</span>
                </>
              ) : (
                <>
                  <span className="tracking-wide">Masuk ke Arena Koding</span>
                  <Icon
                    name="arrow_forward"
                    className="text-[22px] transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </Button>
          </div>

          {/* Snippet Verification Status Bar */}
          <div
            className={`mt-4 p-3 bg-surface-container-lowest border-2 border-outline-variant flex items-center gap-2.5 transition-all ${showFeedback ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          >
            <Icon name="terminal" className="text-secondary text-xl" />
            <div className="font-mono text-code-md text-on-surface truncate">
              <span className="text-primary">Status:</span> Menunggu
              kredensial...
            </div>
          </div>
        </form>

        {/* Footer Switcher Links */}
        <div className="flex flex-col items-center gap-3 mt-6 text-center">
          <div className="font-mono text-body-md text-on-surface-variant">
            Belum punya akun PyJourney?{" "}
            <Link
              href="/daftar"
              className="font-bold text-secondary hover:underline transition-colors ml-1"
            >
              Daftar Sekarang (Gratis)
            </Link>
          </div>
          <div className="flex items-center gap-4 text-on-surface-variant font-mono text-body-sm">
            <Link
              href="/"
              className="hover:text-on-surface transition-colors flex items-center gap-1"
            >
              <Icon name="arrow_back" className="text-base" />
              <span>Kembali ke Beranda</span>
            </Link>
            <span>•</span>
            <Link href="#" className="hover:text-on-surface transition-colors">
              Bantuan
            </Link>
            <span>•</span>
            <span className="font-mono text-code-md text-on-surface-variant">
              Python 3.13
            </span>
          </div>
        </div>
      </div>

      {notice ? <AuthNotice>{notice}</AuthNotice> : null}
    </section>
  );
}
