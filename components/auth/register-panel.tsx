"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { AuthBackLink } from "./auth-back-link";
import { AuthDivider } from "./auth-divider";
import { AuthField } from "./auth-field";
import { AuthNotice } from "./auth-notice";
import { PasswordField } from "./password-field";
import { SsoButtons } from "./sso-buttons";

type SkillValue = "beginner" | "some" | "refresh";

type SkillLevel = {
  value: SkillValue;
  title: string;
  description: string;
  icon: string;
  tone: string;
};

const skillLevels: SkillLevel[] = [
  {
    value: "beginner",
    title: "Baru Mulai",
    description: "Pemula tanpa latar koding",
    icon: "school",
    tone: "text-primary",
  },
  {
    value: "some",
    title: "Pernah Coba",
    description: "Tahu print & variabel dasar",
    icon: "code_blocks",
    tone: "text-tertiary",
  },
  {
    value: "refresh",
    title: "Menengah",
    description: "Asah logika & syntax refresh",
    icon: "bolt",
    tone: "text-secondary",
  },
];

const USERNAME_PATTERN = /^[A-Za-z0-9_]{3,20}$/;

/** Kartu pendaftaran: SSO demo, form manual, dan pemilihan level. */
export function RegisterPanel() {
  const [notice, setNotice] = useState<string | null>(null);
  const [username, setUsername] = useState("");
  const [skill, setSkill] = useState<SkillValue>("beginner");
  const [accepted, setAccepted] = useState(false);

  const trimmedUsername = username.trim();
  const usernameValid = USERNAME_PATTERN.test(trimmedUsername);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      "Form demo — pendaftaran belum tersambung ke backend. Data tidak dikirim.",
    );
  }

  return (
    <section className="flex w-full flex-col gap-space-md rounded-2xl bg-surface-container p-space-md shadow-tactile-lg sm:p-space-lg">
      <SsoButtons
        mode="register"
        onUnavailable={(provider) =>
          setNotice(`${provider} belum tersedia di demo ini.`)
        }
      />

      <AuthDivider>atau daftar manual</AuthDivider>

      <form className="flex flex-col gap-space-md" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
          <AuthField
            label="Nama Lengkap"
            icon="person"
            id="register-name"
            name="name"
            type="text"
            placeholder="Nama kamu"
            autoComplete="name"
            required
          />

          <AuthField
            label="Username Koder"
            icon="alternate_email"
            id="register-username"
            name="username"
            type="text"
            placeholder="username_py"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            minLength={3}
            maxLength={20}
            pattern="[A-Za-z0-9_]{3,20}"
            title="Gunakan 3–20 karakter: huruf, angka, atau garis bawah."
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            hint={
              trimmedUsername
                ? usernameValid
                  ? "Format valid"
                  : "3–20 huruf, angka, _"
                : "Min. 3 karakter"
            }
            hintTone={
              trimmedUsername ? (usernameValid ? "tertiary" : "error") : "muted"
            }
            trailing={
              usernameValid ? (
                <Icon name="verified" className="text-[20px] text-tertiary" />
              ) : undefined
            }
            required
          />
        </div>

        <AuthField
          label="Email Aktif"
          icon="mail"
          id="register-email"
          name="email"
          type="email"
          placeholder="nama@email.com"
          autoComplete="email"
          required
        />

        <PasswordField
          id="register-password"
          name="password"
          label="Kata Sandi"
          placeholder="Kombinasi huruf, angka, simbol"
          autoComplete="new-password"
          minLength={8}
          showStrength
        />

        <fieldset className="mt-1 flex flex-col gap-space-xs">
          <legend className="flex items-center gap-1.5 text-body-md font-bold text-on-surface">
            <Icon
              name="trending_up"
              className="text-[16px] text-on-surface-variant"
            />
            Tingkat Kemampuan Python Saat Ini
          </legend>

          <div className="grid grid-cols-1 gap-space-sm pt-1 sm:grid-cols-3">
            {skillLevels.map((level) => {
              const selected = skill === level.value;

              return (
                <label
                  key={level.value}
                  className={cn(
                    "relative flex cursor-pointer flex-col rounded-lg p-space-sm shadow-tactile-sm transition-colors",
                    selected
                      ? "bg-surface-container-highest ring-2 ring-primary"
                      : "bg-surface-container-high hover:bg-surface-container-highest",
                  )}
                >
                  <input
                    type="radio"
                    name="skill"
                    value={level.value}
                    checked={selected}
                    onChange={() => setSkill(level.value)}
                    className="sr-only"
                  />
                  <span className="mb-1 flex items-center justify-between">
                    <Icon
                      name={level.icon}
                      className={cn("text-[20px]", level.tone)}
                    />
                    <span
                      className={cn(
                        "flex h-4 w-4 items-center justify-center rounded-full",
                        selected
                          ? "bg-primary text-on-primary"
                          : "bg-surface-container",
                      )}
                    >
                      {selected ? (
                        <Icon name="check" className="text-[12px]" />
                      ) : null}
                    </span>
                  </span>
                  <span className="text-body-md font-bold text-on-surface">
                    {level.title}
                  </span>
                  <span className="mt-0.5 text-body-sm text-on-surface-variant">
                    {level.description}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-space-xs flex items-start gap-space-sm">
          <input
            id="register-terms"
            name="terms"
            type="checkbox"
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            required
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-outline-variant accent-primary"
          />
          <label
            htmlFor="register-terms"
            className="text-body-sm leading-relaxed text-on-surface-variant"
          >
            Saya menyetujui{" "}
            <a
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setNotice(
                  "Dokumen Syarat & Ketentuan belum tersedia di demo ini.",
                );
              }}
              className="font-bold text-tertiary hover:underline"
            >
              Syarat & Ketentuan
            </a>{" "}
            serta{" "}
            <a
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setNotice(
                  "Dokumen Kebijakan Privasi belum tersedia di demo ini.",
                );
              }}
              className="font-bold text-tertiary hover:underline"
            >
              Kebijakan Privasi
            </a>{" "}
            PyJourney. Akun dapat dihapus kapan saja.
          </label>
        </div>

        <Button type="submit" size="lg" className="w-full">
          <Icon
            name="rocket_launch"
            className="text-[22px] transition-transform group-hover:-rotate-12"
          />
          <span>Daftar & Mulai Belajar Gratis</span>
        </Button>

        {notice ? <AuthNotice>{notice}</AuthNotice> : null}
      </form>

      <div className="flex flex-col items-center justify-between gap-space-sm pt-space-xs text-body-sm text-on-surface-variant sm:flex-row">
        <p>
          Sudah punya akun?{" "}
          <Link
            href="/masuk"
            className="font-bold text-primary transition-colors hover:underline"
          >
            Masuk di sini
          </Link>
        </p>
        <AuthBackLink />
      </div>
    </section>
  );
}
