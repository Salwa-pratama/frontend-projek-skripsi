import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AuthShellProps = {
  maxWidth?: "narrow" | "wide";
  className?: string;
  children: ReactNode;
};

const widthStyles = {
  narrow: "max-w-[520px]",
  wide: "max-w-6xl",
} as const;

/** Pembungkus halaman auth: glow ambient dan lebar konten yang konsisten. */
export function AuthShell({
  maxWidth = "narrow",
  className,
  children,
}: AuthShellProps) {
  return (
    <main className="relative flex flex-1 items-start justify-center overflow-hidden px-gutter py-space-xl md:px-gutter-desktop md:py-space-2xl lg:items-center">
      <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-secondary/10 blur-3xl" />
      <div
        className={cn("relative z-10 w-full", widthStyles[maxWidth], className)}
      >
        {children}
      </div>
    </main>
  );
}
