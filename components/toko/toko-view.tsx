"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { StoreHeaderBanner } from "./store-header-banner";
import { BoosterCard } from "./booster-card";
import { ThemeCard } from "./theme-card";
import { AccessoryCard } from "./accessory-card";
import { FreeGemsTipCard } from "./free-gems-tip-card";
import type { BoosterItem, ThemeItem, AccessoryItem } from "./types";

type CategoryFilter = "all" | "booster" | "editor" | "avatar" | "bundle";

const INITIAL_BOOSTERS: BoosterItem[] = [
  {
    id: "refill-hearts",
    title: "Isi Penuh Nyawa (5/5)",
    description:
      "Kembalikan semua nyawa seketika agar kamu bebas mencoba sintaks error saat sandbox.",
    price: 350,
    icon: "favorite",
    badge: "STOK 5/5",
    badgeTone: "surface",
    isMaxStock: true,
  },
  {
    id: "streak-freeze",
    title: "Pelindung Streak (Freeze)",
    description:
      "Lindungi streak apimu dari reset jika terpaksa libur koding 1 hari penuh karena sibuk.",
    price: 200,
    icon: "ac_unit",
    badge: "POPULER",
    badgeTone: "secondary",
    stockStatus: "Slot: 1/2 Aktif",
  },
  {
    id: "xp-potion",
    title: "Ramuan 2x XP (15 Menit)",
    description:
      "Dapatkan 2x lipat EXP dari setiap submission kode, unit test lolos, dan kuis algoritma kilat.",
    price: 150,
    icon: "science",
    badge: "+100% XP",
    badgeTone: "secondary",
  },
  {
    id: "infinite-hearts",
    title: "Nyawa Tanpa Batas (1 Jam)",
    description:
      "Eksperimen kode bebas risiko: SyntaxError atau IndexError tidak akan mengurangi nyawamu.",
    price: 450,
    icon: "all_inclusive",
    badge: "1 JAM",
    badgeTone: "error",
  },
];

const INITIAL_THEMES: ThemeItem[] = [
  {
    id: "dracula-pro",
    title: "Dracula Cyber Pro",
    description:
      "Palet warna ungu gelap misterius dengan kontras sintaks neon tajam yang memanjakan mata begadang.",
    price: 500,
    badge: "DIPAKAI",
    isActive: true,
    fileName: "main.py",
    versionLabel: "v3.12",
    codeSnippet: `def solve():\n    return "Cyberpunk"`,
    themeTag: "Neon Dark",
    palette: {
      bg: "bg-[#1e172e]",
      border: "border-purple-500/40",
      header: "bg-[#281f3d]",
      codeColor: "text-purple-200",
      keywordColor: "text-pink-400",
      stringColor: "text-yellow-300",
      commentColor: "text-purple-400",
    },
  },
  {
    id: "monokai-cyber",
    title: "Monokai Vivid Retro",
    description:
      "Warna klasik programmer sejati: latar hitam arang dengan semburat kuning, hijau limau, dan oranye terang.",
    price: 450,
    isOwned: true,
    fileName: "script.py",
    versionLabel: "Classic",
    codeSnippet: `for i in range(10):\n    print(i)`,
    themeTag: "Retro",
    palette: {
      bg: "bg-[#272822]",
      border: "border-yellow-600/40",
      header: "bg-[#1e1f1c]",
      codeColor: "text-[#f8f8f2]",
      keywordColor: "text-[#f92672]",
      stringColor: "text-[#e6db74]",
      commentColor: "text-[#75715e]",
    },
  },
  {
    id: "matrix-terminal",
    title: "Hacker Matrix 1999",
    description:
      "Nuansa hijau CRT fosfor retro dengan efek scanline koding serasa menyusup ke mainframe rahasia.",
    price: 600,
    fileName: "hack.py",
    versionLabel: "Green CRT",
    codeSnippet: `while True:\n    bypass_firewall()`,
    themeTag: "Matrix",
    palette: {
      bg: "bg-[#0d1f0d]",
      border: "border-green-500/40",
      header: "bg-[#061206]",
      codeColor: "text-green-300",
      keywordColor: "text-emerald-400",
      stringColor: "text-lime-300",
      commentColor: "text-green-700",
    },
  },
  {
    id: "nord-arctic",
    title: "Nord Deep Arctic",
    description:
      "Kombinasi warna es kutub utara yang menenangkan: biru laut dalam, abu-abu salju, dan aksen frost tebal.",
    price: 400,
    fileName: "arctic.py",
    versionLabel: "Nordic",
    codeSnippet: `temperature = -15\nprint("Cold")`,
    themeTag: "Arctic",
    palette: {
      bg: "bg-[#022129]",
      border: "border-cyan-600/40",
      header: "bg-[#00313d]",
      codeColor: "text-cyan-200",
      keywordColor: "text-teal-400",
      stringColor: "text-emerald-300",
      commentColor: "text-cyan-600",
    },
  },
];

const INITIAL_ACCESSORIES: AccessoryItem[] = [
  {
    id: "badge-debugger",
    title: 'Badge Gelar: "Guru Debugger"',
    description:
      "Menyematkan lencana kaca pembesar emas berkilau di samping namamu pada papan peringkat.",
    price: 800,
    icon: "search",
    categoryTag: "Gelar Profil",
  },
  {
    id: "cyber-snake-hat",
    title: "Topi Cyber Snake Maskot",
    description:
      "Topi visor berornamen ular Python digital berkedip animasi pada foto profil bulat milikmu.",
    price: 1000,
    icon: "smart_toy",
    badge: "LEGENDARY",
    categoryTag: "Skin Kosmetik",
  },
  {
    id: "starter-bundle",
    title: "Bundel Starter Pack Coder",
    description:
      "Paket komplet: 1x Refill Nyawa + 1x Pelindung Streak + 2x Botol Ramuan EXP 15 Menit.",
    price: 550,
    oldPrice: 850,
    discountBadge: "HEMAT 40%",
    isBundle: true,
  },
];

const CATEGORY_TABS: { id: CategoryFilter; label: string; icon: string }[] = [
  { id: "all", label: "Semua Item", icon: "widgets" },
  { id: "booster", label: "Booster & Nyawa", icon: "favorite" },
  { id: "editor", label: "Tema Sandbox & Editor", icon: "code_blocks" },
  { id: "avatar", label: "Aksesoris & Badge", icon: "verified" },
  { id: "bundle", label: "Bundel Spesial", icon: "featured_play_list" },
];

/**
 * Tampilan konten modular untuk Tab Toko / Bazaar.
 */
export function TokoView() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [gems, setGems] = useState(750);
  const [notification, setNotification] = useState<string | null>(null);

  function notify(msg: string) {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  }

  function handleBuyBooster(item: BoosterItem) {
    if (gems < item.price) {
      notify(`Gems tidak cukup untuk membeli ${item.title}!`);
      return;
    }
    setGems((g) => g - item.price);
    notify(
      `Berhasil membeli ${item.title}! Saldo sisa: ${gems - item.price} Gems.`,
    );
  }

  function handleSelectTheme(theme: ThemeItem) {
    if (theme.isActive) return;
    if (gems < theme.price) {
      notify(`Gems tidak cukup untuk membuka tema ${theme.title}!`);
      return;
    }
    setGems((g) => g - theme.price);
    notify(`Berhasil membuka tema ${theme.title}!`);
  }

  function handleBuyAccessory(item: AccessoryItem) {
    if (gems < item.price) {
      notify(`Gems tidak cukup untuk membeli ${item.title}!`);
      return;
    }
    setGems((g) => g - item.price);
    notify(`Berhasil mendapatkan ${item.title}!`);
  }

  const showBooster = activeCategory === "all" || activeCategory === "booster";
  const showEditor = activeCategory === "all" || activeCategory === "editor";
  const showAvatar = activeCategory === "all" || activeCategory === "avatar";
  const showBundle = activeCategory === "all" || activeCategory === "bundle";

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-20">
      {/* Toast Notifikasi Feedback Transaksi */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 animate-bounce rounded-2xl border border-secondary bg-surface-container-high px-5 py-3 font-sans text-body-md font-bold text-secondary shadow-[0_8px_24px_rgba(0,0,0,0.6)]">
          {notification}
        </div>
      )}

      {/* Banner Header Toko */}
      <StoreHeaderBanner
        gemBalance={gems}
        onEarnGems={() =>
          notify("Selesaikan tantangan harian untuk bonus permata ekstra!")
        }
      />

      {/* Kategori Tab Filter */}
      <section
        aria-label="Kategori Item Toko"
        className="flex items-center gap-space-xs overflow-x-auto pb-1 sm:gap-space-sm"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-space-md py-2 font-sans text-body-sm font-bold uppercase tracking-wider transition-all active:translate-y-0.5 ${
                isActive
                  ? "border-b-[3px] border-[#00285c] bg-primary text-on-primary shadow-tactile-sm"
                  : "border border-surface-container-high bg-surface-container text-on-surface-variant hover:bg-surface-bright hover:text-on-surface shadow-tactile-xs"
              }`}
            >
              <Icon
                name={tab.icon}
                className={`text-[18px] ${
                  isActive ? "text-on-primary" : "text-outline"
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {/* SECTION 1: Booster Nyawa & Proteksi Streak */}
      {showBooster && (
        <section className="flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-container/20 text-secondary">
                <Icon name="bolt" className="text-[20px]" />
              </div>
              <h2 className="font-sans text-headline-sm font-bold text-on-surface">
                Booster Nyawa &amp; Pelindung Streak
              </h2>
            </div>
            <span className="font-sans text-xs text-on-surface-variant">
              Gunakan untuk menjaga kontinuitas koding
            </span>
          </div>

          <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
            {INITIAL_BOOSTERS.map((booster) => (
              <BoosterCard
                key={booster.id}
                item={booster}
                onBuy={handleBuyBooster}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2: Tema Visual Sandbox Editor */}
      {showEditor && (
        <section className="flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-container/20 text-primary">
                <Icon name="palette" className="text-[20px]" />
              </div>
              <h2 className="font-sans text-headline-sm font-bold text-on-surface">
                Kustomisasi Tema Code Sandbox
              </h2>
            </div>
            <span className="font-sans text-xs text-on-surface-variant">
              Terapkan langsung di arena latihan
            </span>
          </div>

          <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
            {INITIAL_THEMES.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                onSelect={handleSelectTheme}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: Kosmetik Maskot & Gelar Papan Skor */}
      {(showAvatar || showBundle) && (
        <section className="flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tertiary-container/20 text-tertiary">
                <Icon name="diamond" className="text-[20px]" />
              </div>
              <h2 className="font-sans text-headline-sm font-bold text-on-surface">
                Aksesoris Avatar &amp; Bundel Spesial
              </h2>
            </div>
            <span className="font-sans text-xs text-on-surface-variant">
              Pamerkan prestasimu ke sesama murid di liga
            </span>
          </div>

          <div className="grid grid-cols-1 gap-space-md md:grid-cols-3">
            {INITIAL_ACCESSORIES.filter(
              (acc) =>
                (showAvatar && !acc.isBundle) || (showBundle && acc.isBundle),
            ).map((accessory) => (
              <AccessoryCard
                key={accessory.id}
                item={accessory}
                onBuy={handleBuyAccessory}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: Tips Mendapatkan Permata Gratis */}
      <FreeGemsTipCard />
    </div>
  );
}
