import Link from "next/link";
import { curriculum } from "@/lib/curriculum";
import { AuthBackLink } from "./auth-back-link";

/** Baris tautan bawah halaman login. */
export function AuthFooterLinks() {
  const version = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-space-md gap-y-space-xs text-body-sm text-on-surface-variant">
      <AuthBackLink />
      <span aria-hidden="true">•</span>
      <Link
        href="#"
        className="text-body-sm transition-colors hover:text-on-surface"
      >
        Bantuan
      </Link>
      <span aria-hidden="true">•</span>
      <span className="font-mono text-code-md text-on-surface-variant">
        Python {version}
      </span>
    </div>
  );
}
