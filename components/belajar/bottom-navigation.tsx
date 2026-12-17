"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icon";

type NavItem = {
  href: string;
  icon: string;
  label: string;
  path: string;
};

const navItems: NavItem[] = [
  { href: "/home", icon: "school", label: "BELAJAR", path: "belajar" },
  { href: "/home/misi", icon: "terminal", label: "MISI", path: "latihan" },
  {
    href: "/home/leaderboard",
    icon: "leaderboard",
    label: "SKOR",
    path: "papan-skor",
  },
  { href: "/home/toko", icon: "storefront", label: "TOKO", path: "toko" },
  {
    href: "/home/profil",
    icon: "account_circle",
    label: "PROFIL",
    path: "profil",
  },
];

/**
 * Floating bottom navigation dock with tactile buttons.
 * Highlights active route based on pathname.
 */
export function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu Utama"
      className="fixed bottom-4 left-0 right-0 z-50 flex justify-center items-center pointer-events-none px-space-md"
    >
      <div className="pointer-events-auto bg-surface-container-lowest/95 backdrop-blur-xl border-2 border-outline-variant px-space-md py-2 shadow-tactile-lg flex items-center gap-space-xs sm:gap-space-sm">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/home" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.path}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-space-xs px-space-md py-2 transition-all ${
                isActive
                  ? "bg-primary-container text-on-primary font-bold border-2 border-primary shadow-tactile"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60"
              }`}
            >
              <Icon name={item.icon} className="w-5 h-5" />
              <span className="font-label-badge text-label-badge uppercase tracking-wider text-xs hidden sm:inline">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
