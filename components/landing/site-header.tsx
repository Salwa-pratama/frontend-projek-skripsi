"use client";

import { useState } from "react";
import Link from "next/link";
import { Brand } from "@/components/ui/brand";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { landingNav } from "@/lib/landing-content";

/** Header tetap dengan navigasi desktop dan menu seluler. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-surface-dim/85 shadow-tactile-xs backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-gutter-desktop">
        <div className="flex items-center gap-space-lg">
          <Brand showBadge />
          <nav
            aria-label="Navigasi utama"
            className="ml-space-md hidden items-center gap-space-md md:flex"
          >
            {landingNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-space-xs py-space-xs text-body-md text-on-surface-variant transition-colors hover:text-on-surface"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-space-md md:flex">
          <Link
            href="/masuk"
            className="px-space-md py-space-sm text-body-md text-on-surface transition-colors hover:text-primary"
          >
            Masuk
          </Link>
          <ButtonLink href="/daftar" size="md" className="px-space-lg">
            Daftar Gratis
          </ButtonLink>
          <Link
            href="/masuk"
            aria-label="Masuk"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-on-primary transition-transform hover:-translate-y-0.5"
          >
            <Icon name="person" className="text-[18px]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-container-high text-on-surface shadow-tactile-sm transition-transform active:translate-y-0.5 active:shadow-none md:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="text-[24px]" />
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-outline-variant/30 bg-surface-container-low px-gutter pb-space-md pt-space-sm md:hidden"
        >
          <nav
            aria-label="Navigasi seluler"
            className="flex flex-col gap-space-xs"
          >
            {landingNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-space-sm py-space-sm text-body-md text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-space-md flex items-center gap-space-sm">
            <ButtonLink
              href="/masuk"
              variant="secondary"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Masuk
            </ButtonLink>
            <ButtonLink
              href="/daftar"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Daftar Gratis
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}
