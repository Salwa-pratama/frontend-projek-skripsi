"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { AuthDivider } from "./auth-divider";
import { AuthField } from "./auth-field";
import { AuthNotice } from "./auth-notice";
import { PasswordField } from "./password-field";
import { SsoButtons } from "./sso-buttons";

type LoginPanelProps = {
  pythonLabel: string;
};

/** Kartu login: brand crest, SSO demo, dan form email/username. */
export function LoginPanel({ pythonLabel }: LoginPanelProps) {
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "Form demo — autentikasi belum tersambung ke backend. UI siap dihubungkan ke API.",
    );
  }

  return (
    <section className="relative rounded-2xl bg-surface-container p-6 shadow-tactile-lg sm:p-8">
      <div className="mb-space-lg flex flex-col items-center text-center">
        <div className="relative mb-space-sm flex items-center justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-surface-container-high shadow-tactile-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container-lowest">
              <Icon
                name="terminal"
                filled
                className="text-[30px] text-primary"
              />
            </div>
          </div>
          <span className="absolute -bottom-1 -right-2 rounded-full bg-secondary px-2 py-0.5 text-body-sm font-extrabold text-on-secondary shadow-tactile-sm">
            v{pythonLabel}
          </span>
        </div>

        <div className="mb-2 inline-flex items-center gap-space-xs rounded-full bg-surface-container-lowest px-space-md py-1 font-mono text-code-md text-primary shadow-[inset_0_2px_6px_rgba(0,0,0,0.3)]">
          <span className="text-secondary">&gt;&gt;&gt;</span>
          <span className="tracking-wide">import pyjourney</span>
        </div>

        <h1 className="text-headline-lg font-black tracking-tight text-on-surface">
          Selamat Datang Kembali, Koder!
        </h1>
        <p className="mt-1.5 max-w-sm text-body-md text-on-surface-variant">
          Masuk untuk melanjutkan perjalanan Python-mu dari titik terakhir.
        </p>
      </div>

      <form className="flex flex-col gap-space-md" onSubmit={handleSubmit}>
        <SsoButtons
          mode="login"
          onUnavailable={(provider) =>
            setNotice(`${provider} belum tersedia di demo ini.`)
          }
        />

        <AuthDivider>atau masuk dengan email</AuthDivider>

        <AuthField
          label="Email atau Username Koder"
          icon="mail"
          id="login-identifier"
          name="identifier"
          type="text"
          placeholder="nama@email.com atau username"
          autoComplete="username"
          hint="str"
          hintTone="primary"
          required
        />

        <PasswordField
          id="login-password"
          name="password"
          label="Kata Sandi"
          hint="bytes"
          hintTone="secondary"
          placeholder="Minimal 8 karakter"
          autoComplete="current-password"
          minLength={8}
        />

        <div className="mt-1 flex flex-wrap items-center justify-between gap-space-sm text-body-sm">
          <label className="flex cursor-pointer select-none items-center gap-2 text-on-surface-variant">
            <input
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded border-outline-variant accent-primary"
            />
            Ingat di perangkat ini
          </label>
          <button
            type="button"
            onClick={() =>
              setNotice("Reset kata sandi belum tersedia di demo ini.")
            }
            className="font-bold text-primary underline-offset-4 transition-colors hover:text-primary hover:underline"
          >
            Lupa Password?
          </button>
        </div>

        <Button type="submit" size="lg" className="mt-space-xs w-full">
          <span>Masuk ke Arena Koding</span>
          <Icon
            name="arrow_forward"
            className="text-[22px] transition-transform group-hover:translate-x-1"
          />
        </Button>

        {notice ? <AuthNotice>{notice}</AuthNotice> : null}
      </form>
    </section>
  );
}
