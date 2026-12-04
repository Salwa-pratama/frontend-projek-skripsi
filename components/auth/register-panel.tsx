"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { AuthBackLink } from "./auth-back-link";
import { AuthDivider } from "./auth-divider";
import { AuthField } from "./auth-field";
import { AuthNotice } from "./auth-notice";
import { PasswordField } from "./password-field";
import { useRegister } from "@/modules/auth/hooks";
import { useInvalidateAuth } from "@/modules/auth/hooks";
import { getAuthErrorMessage } from "@/modules/auth/services";
import { NPM_PATTERN, PASSWORD_MIN_LENGTH } from "@/modules/auth/types";

type RegisterPanelProps = {
  callbackUrl: string;
  router: ReturnType<typeof useRouter>;
};

/** Kartu pendaftaran mahasiswa: form NPM, email, nama lengkap, kelas, password. */
export function RegisterPanel({ callbackUrl, router }: RegisterPanelProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [npm, setNpm] = useState("");
  const [accepted, setAccepted] = useState(false);

  const trimmedNpm = npm.trim();
  const npmValid = NPM_PATTERN.test(trimmedNpm);

  const { mutateAsync: register } = useRegister();
  const { invalidateMe } = useInvalidateAuth();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const kelas = formData.get("kelas") as string;

    // Validasi NPM
    if (!npmValid) {
      setNotice("NPM harus 8–12 digit angka");
      setIsLoading(false);
      return;
    }

    // Validasi password
    if (password.length < PASSWORD_MIN_LENGTH) {
      setNotice(`Kata sandi minimal ${PASSWORD_MIN_LENGTH} karakter`);
      setIsLoading(false);
      return;
    }

    // Validasi terms
    if (!accepted) {
      setNotice("Harus menyetujui Syarat & Ketentuan");
      setIsLoading(false);
      return;
    }

    try {
      await register({ npm: trimmedNpm, email, name, kelas, password });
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
    <section className="flex w-full flex-col gap-space-md rounded-2xl bg-surface-container p-space-md shadow-tactile-lg sm:p-space-lg">
      <AuthDivider>Daftar Akun Mahasiswa</AuthDivider>

      <form className="flex flex-col gap-space-md" onSubmit={handleSubmit}>
        <AuthField
          label="NPM (Nomor Pokok Mahasiswa)"
          icon="badge"
          id="register-npm"
          name="npm"
          type="text"
          placeholder="Contoh: 12345678"
          autoComplete="off"
          spellCheck={false}
          value={npm}
          onChange={(event) => setNpm(event.target.value)}
          hint={
            trimmedNpm
              ? npmValid
                ? "Format NPM valid"
                : "Harus 8–12 digit angka"
              : "Masukkan NPM kamu"
          }
          hintTone={
            trimmedNpm ? (npmValid ? "tertiary" : "error") : "muted"
          }
          trailing={
            npmValid ? (
              <Icon name="verified" className="text-[20px] text-tertiary" />
            ) : undefined
          }
          required
        />

        <AuthField
          label="Nama Lengkap"
          icon="person"
          id="register-name"
          name="name"
          type="text"
          placeholder="Nama lengkap sesuai KTM"
          autoComplete="name"
          required
        />

        <AuthField
          label="Email Aktif"
          icon="mail"
          id="register-email"
          name="email"
          type="email"
          placeholder="[EMAIL_2]"
          autoComplete="email"
          required
        />

        <AuthField
          label="Kelas"
          icon="groups"
          id="register-kelas"
          name="kelas"
          type="text"
          placeholder="Contoh: TI-2A / IF-3B"
          autoComplete="off"
          required
        />

        <PasswordField
          id="register-password"
          name="password"
          label="Kata Sandi"
          placeholder="Kombinasi huruf, angka, simbol"
          autoComplete="new-password"
          minLength={PASSWORD_MIN_LENGTH}
          showStrength
        />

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

        <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <svg
                className="mr-2 h-5 w-5 animate-spin"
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
              Mendaftar...
            </>
          ) : (
            <>
              <Icon
                name="rocket_launch"
                className="text-[22px] transition-transform group-hover:-rotate-12"
              />
              <span>Daftar & Mulai Belajar Gratis</span>
            </>
          )}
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