"use client";

import { useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import { AuthField, type AuthHintTone } from "./auth-field";

type PasswordFieldProps = {
  id: string;
  name: string;
  label: string;
  hint?: ReactNode;
  hintTone?: AuthHintTone;
  placeholder?: string;
  autoComplete?: string;
  minLength?: number;
  required?: boolean;
  showStrength?: boolean;
  onChange?: (value: string) => void;
  value?: string;
};

type PasswordScore = {
  score: number;
  label: string;
  textClassName: string;
  barClassName: string;
};

function scorePassword(value: string): PasswordScore {
  if (!value) {
    return {
      score: 0,
      label: "—",
      textClassName: "text-outline",
      barClassName: "",
    };
  }

  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[a-zA-Z]/.test(value) && /\d/.test(value)) score += 1;
  if (/[^a-zA-Z0-9]/.test(value) || value.length >= 12) score += 1;
  score = Math.max(1, score);

  if (score === 1) {
    return {
      score,
      label: "Lemah",
      textClassName: "text-error",
      barClassName: "bg-error",
    };
  }

  if (score === 2) {
    return {
      score,
      label: "Sedang",
      textClassName: "text-tertiary",
      barClassName: "bg-tertiary",
    };
  }

  return {
    score,
    label: "Kuat",
    textClassName: "text-secondary",
    barClassName: "bg-secondary",
  };
}

/** Input kata sandi dengan tombol tampil/sembunyi dan indikator kekuatan. */
export function PasswordField({
  id,
  name,
  label,
  hint,
  hintTone,
  placeholder,
  autoComplete,
  minLength,
  required = true,
  showStrength = false,
  onChange,
  value: controlledValue,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [internalValue, setInternalValue] = useState(controlledValue ?? "");
  const value = controlledValue ?? internalValue;
  const strength = scorePassword(value);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    if (controlledValue === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <AuthField
      id={id}
      name={name}
      label={label}
      icon="lock"
      type={visible ? "text" : "password"}
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      autoComplete={autoComplete}
      minLength={minLength}
      required={required}
      hint={showStrength ? undefined : hint}
      hintTone={hintTone}
      labelAside={
        showStrength ? (
          <span
            className={cn(
              "font-mono text-code-md font-bold",
              strength.textClassName,
            )}
          >
            {strength.label}
          </span>
        ) : undefined
      }
      trailing={
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={
            visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
          }
          aria-pressed={visible}
          className="rounded-lg p-1.5 text-outline transition-colors hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Icon
            name={visible ? "visibility_off" : "visibility"}
            className="text-[20px]"
          />
        </button>
      }
    >
      {showStrength ? (
        <div className="flex flex-col gap-1.5">
          <div className="mt-1 grid grid-cols-3 gap-2" aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                className={cn(
                  "h-1.5 rounded-full transition-colors",
                  index < strength.score
                    ? strength.barClassName
                    : "bg-surface-container-highest",
                )}
              />
            ))}
          </div>
          <p className="text-body-sm text-on-surface-variant">
            Gunakan minimal 8 karakter dengan campuran angka dan simbol.
          </p>
        </div>
      ) : null}
    </AuthField>
  );
}
