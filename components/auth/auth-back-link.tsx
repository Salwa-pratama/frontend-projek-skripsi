import Link from "next/link";
import { Icon } from "@/components/ui/icon";

/** Tautan kembali ke landing page. */
export function AuthBackLink() {
  return (
    <Link
      href="/"
      className="flex items-center gap-1 text-body-sm text-on-surface-variant transition-colors hover:text-on-surface"
    >
      <Icon name="arrow_back" className="text-[16px]" />
      Kembali ke Beranda
    </Link>
  );
}
