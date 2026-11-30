import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";

/** Bar status demo untuk login/daftar yang belum terhubung ke backend. */
export function AuthNotice({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="flex items-start gap-space-sm rounded-xl bg-surface-container-high p-space-md"
    >
      <Icon
        name="terminal"
        className="mt-0.5 shrink-0 text-[20px] text-secondary"
      />
      <p className="font-mono text-code-md text-on-surface">
        <span className="text-tertiary">Status:</span> {children}
      </p>
    </div>
  );
}
