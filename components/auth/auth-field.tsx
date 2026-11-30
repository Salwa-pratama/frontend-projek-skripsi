import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type AuthHintTone =
  "primary" | "secondary" | "tertiary" | "muted" | "error";

const hintStyles: Record<AuthHintTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  muted: "text-on-surface-variant",
  error: "text-error",
};

type AuthFieldProps = Omit<ComponentProps<"input">, "className"> & {
  label: string;
  icon?: string;
  hint?: ReactNode;
  hintTone?: AuthHintTone;
  labelAside?: ReactNode;
  trailing?: ReactNode;
  children?: ReactNode;
};

/** Input berlabel dengan ikon kiri, hint kanan, dan slot aksi opsional. */
export function AuthField({
  label,
  icon,
  hint,
  hintTone = "muted",
  labelAside,
  trailing,
  children,
  id,
  name,
  ...props
}: AuthFieldProps) {
  const fieldId = id ?? name;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-space-sm">
        <label htmlFor={fieldId} className="text-label-badge text-on-surface">
          {label}
        </label>
        {labelAside ??
          (hint ? (
            <span
              className={cn(
                "font-mono text-code-md font-medium",
                hintStyles[hintTone],
              )}
            >
              {hint}
            </span>
          ) : null)}
      </div>

      <div className="relative flex items-center">
        {icon ? (
          <Icon
            name={icon}
            className="pointer-events-none absolute left-3.5 text-[20px] text-outline"
          />
        ) : null}
        <input
          id={fieldId}
          name={name}
          className={cn(
            "w-full rounded-xl bg-surface-container-lowest py-3 text-body-md text-on-surface shadow-[inset_0_2px_6px_rgba(0,0,0,0.3)] outline-none transition placeholder:text-outline-variant/70 focus:ring-2 focus:ring-primary",
            icon ? "pl-11" : "pl-4",
            trailing ? "pr-12" : "pr-4",
          )}
          {...props}
        />
        {trailing ? (
          <div className="absolute right-2 flex items-center">{trailing}</div>
        ) : null}
      </div>

      {children}
    </div>
  );
}
