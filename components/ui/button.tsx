import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "gold" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
  "group inline-flex items-center justify-center gap-space-sm rounded-xl font-black tracking-wide transition-all disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-container text-on-primary-container shadow-rim-primary hover:-translate-y-0.5 hover:bg-primary hover:text-on-primary hover:shadow-rim-primary-lg active:translate-y-1 active:shadow-none",
  secondary:
    "bg-surface-container-high text-on-surface shadow-tactile hover:-translate-y-0.5 hover:bg-surface-container-highest active:translate-y-1 active:shadow-none",
  gold: "bg-secondary text-on-secondary shadow-rim-secondary hover:-translate-y-0.5 hover:shadow-rim-secondary-lg active:translate-y-1 active:shadow-none",
  ghost:
    "bg-surface-container-highest text-on-surface shadow-tactile-md hover:-translate-y-0.5 hover:bg-surface-bright active:translate-y-1 active:shadow-none",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-space-md py-space-xs text-body-sm",
  md: "px-space-lg py-space-sm text-body-md",
  lg: "px-space-xl py-space-md text-body-lg",
};

type ButtonStyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

/** Class builder agar Link dan button memakai gaya yang sama. */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}) {
  return cn(baseStyles, sizeStyles[size], variantStyles[variant], className);
}

type ButtonLinkProps = ComponentProps<typeof Link> &
  Omit<ButtonStyleOptions, "className"> & {
    className?: string;
  };

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonStyles({ variant, size, className })} {...props} />
  );
}

type ButtonProps = ComponentProps<"button"> & ButtonStyleOptions;

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}
