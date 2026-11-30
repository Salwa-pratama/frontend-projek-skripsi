import type { ReactNode } from "react";

/** Garis pemisah dengan label di tengah, dipakai di login dan daftar. */
export function AuthDivider({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex items-center justify-center">
      <div className="h-0.5 w-full bg-surface-container-highest" />
      <span className="absolute bg-surface-container px-space-md text-center font-mono text-code-md font-medium uppercase tracking-wider text-on-surface-variant">
        {children}
      </span>
    </div>
  );
}
