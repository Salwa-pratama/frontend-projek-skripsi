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

/** Kartu pendaftaran: form NPM, nama, email, kelas, password — v2 Lofi Pixel. */
export function RegisterPanel({ callbackUrl, router }: RegisterPanelProps) {
  const [notice, setNotice] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [npm, setNpm] = useState("");
  const [fullName, setFullName] = useState("Budi Santoso");
  const [email, setEmail] = useState("");
  const [kelas, setKelas] = useState("");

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
    const npmValue = formData.get("npm") as string;
    const kelasValue = formData.get("kelas") as string;

    // Validasi NPM
    if (!npmValue || !NPM_PATTERN.test(npmValue.trim())) {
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
      await register({
        npm: npmValue.trim(),
        email,
        name,
        kelas: kelasValue,
        password,
      });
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

  // Password strength calculation
  const [passwordStrength, setPasswordStrength] = useState<{
    text: string;
    tone: "error" | "primary" | "secondary" | "tertiary";
    bars: number;
  }>({ text: "-", tone: "error", bars: 0 });

  const handlePasswordChange = (value: string) => {
    if (value.length === 0) {
      setPasswordStrength({ text: "-", tone: "error", bars: 0 });
    } else if (value.length < 6) {
      setPasswordStrength({ text: "Lemah", tone: "error", bars: 1 });
    } else if (value.length < 10) {
      setPasswordStrength({ text: "Sedang", tone: "primary", bars: 2 });
    } else {
      setPasswordStrength({ text: "Kuat", tone: "secondary", bars: 3 });
    }
  };

  return (
    <section className="flex w-full flex-col gap-space-md rounded-xl bg-surface-container p-space-md shadow-tactile-lg sm:p-space-lg">
      <AuthDivider>Daftar Akun Mahasiswa</AuthDivider>

      <form className="flex flex-col gap-space-md" onSubmit={handleSubmit}>
        {/* NPM Field */}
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
          hintTone={trimmedNpm ? (npmValid ? "tertiary" : "error") : "muted"}
          trailing={
            npmValid ? (
              <Icon name="verified" className="text-[20px] text-tertiary" />
            ) : undefined
          }
          required
        />

        {/* Full Name */}
        <AuthField
          label="Nama Lengkap"
          icon="person"
          id="register-name"
          name="name"
          type="text"
          placeholder="Nama lengkap"
          autoComplete="name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          required
        />

        {/* Email */}
        <AuthField
          label="Email Aktif"
          icon="mail"
          id="register-email"
          name="email"
          type="email"
          placeholder="[EMAIL_2]"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        {/* Kelas */}
        <AuthField
          label="Kelas"
          icon="groups"
          id="register-kelas"
          name="kelas"
          type="text"
          placeholder="Contoh: TI-2A / IF-3B"
          autoComplete="off"
          value={kelas}
          onChange={(event) => setKelas(event.target.value)}
          required
        />

        {/* Password with Strength Indicator */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              className="font-mono text-body-md text-on-surface font-bold flex items-center gap-1.5"
              htmlFor="register-password"
            >
              <Icon name="lock" className="text-sm text-primary" />
              Kata Sandi
            </label>
            <span
              className="font-mono text-label-badge font-bold"
              style={{ color: `var(--color-${passwordStrength.tone})` }}
            >
              {passwordStrength.text}
            </span>
          </div>
          <div className="relative">
            <PasswordField
              id="register-password"
              name="password"
              label=""
              placeholder="Kombinasi huruf, angka, simbol"
              autoComplete="new-password"
              minLength={PASSWORD_MIN_LENGTH}
              onChange={handlePasswordChange}
            />
          </div>
          {/* Password Strength Bars */}
          <div className="grid grid-cols-3 gap-2 mt-1">
            <div
              className={`h-1.5 rounded ${passwordStrength.bars >= 1 ? `bg-${passwordStrength.tone}` : "bg-outline-variant"}`}
            />
            <div
              className={`h-1.5 rounded ${passwordStrength.bars >= 2 ? `bg-${passwordStrength.tone}` : "bg-outline-variant"}`}
            />
            <div
              className={`h-1.5 rounded ${passwordStrength.bars >= 3 ? `bg-${passwordStrength.tone}` : "bg-outline-variant"}`}
            />
          </div>
          <span className="font-mono text-body-sm text-on-surface-variant">
            Gunakan minimal 8 karakter dengan campuran angka dan simbol.
          </span>
        </div>

        {/* Skill Level Selection — segera hadir */}
        <div className="flex flex-col gap-space-xs mt-1">
          <label className="font-mono text-body-md text-on-surface font-bold flex items-center gap-1.5">
            <Icon name="trending_up" className="text-sm text-primary" />
            Tingkat Kemampuan Python Saat Ini
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-1">
            <div className="col-span-3 bg-surface-container-lowest border-2 border-outline-variant p-space-sm shadow-tactile-sm text-center">
              <span className="font-mono text-body-sm text-on-surface-variant">
                Pemilihan tingkat kemampuan{" "}
                <span className="text-secondary font-bold">segera hadir</span>
              </span>
            </div>
          </div>
        </div>

        {/* Agreement Checkbox */}
        <div className="flex items-start gap-space-sm mt-space-xs">
          <input
            checked={accepted}
            onChange={(event) => setAccepted(event.target.checked)}
            className="mt-1 w-4 h-4 bg-surface-container-lowest border-2 border-outline-variant accent-primary focus:ring-0 cursor-pointer"
            id="register-terms"
            type="checkbox"
            required
          />
          <label
            htmlFor="register-terms"
            className="font-mono text-body-sm text-on-surface-variant cursor-pointer leading-tight"
          >
            Saya menyetujui{" "}
            <a
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setNotice("Dokumen Syarat & Ketentuan belum tersedia.");
              }}
              className="text-primary hover:underline font-bold"
            >
              Syarat & Ketentuan
            </a>{" "}
            serta{" "}
            <a
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setNotice("Dokumen Kebijakan Privasi belum tersedia.");
              }}
              className="text-primary hover:underline font-bold"
            >
              Kebijakan Privasi
            </a>{" "}
            PyJourney. Akun dapat dihapus kapan saja.
          </label>
        </div>

        {/* Big Tactile CTA Button */}
        <div className="pt-space-xs">
          <Button
            type="submit"
            size="lg"
            variant="primary"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="animate-spin mr-2">⏳</span>
                <span>Mempersiapkan Lab Koding...</span>
              </>
            ) : (
              <>
                <Icon
                  name="rocket_launch"
                  className="text-[22px] transition-transform group-hover:rotate-12"
                />
                <span>Daftar Gratis</span>
              </>
            )}
          </Button>
        </div>

        {notice ? <AuthNotice>{notice}</AuthNotice> : null}
      </form>

      {/* Footer Switcher */}
      <div className="flex flex-col sm:flex-row items-center justify-between pt-space-xs text-on-surface-variant font-mono text-body-md gap-2">
        <div className="flex items-center gap-1">
          <span>Sudah punya akun?</span>
          <Link
            href="/masuk"
            className="text-secondary font-bold hover:underline"
          >
            Masuk di sini
          </Link>
        </div>
        <AuthBackLink />
      </div>
    </section>
  );
}
