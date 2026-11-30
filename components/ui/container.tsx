import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  className?: string;
  children: ReactNode;
};

/** Pembungkus konten dengan lebar dan padding yang konsisten. */
export function Container({ className, children }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-gutter md:px-margin-desktop",
        className,
      )}
    >
      {children}
    </div>
  );
}
