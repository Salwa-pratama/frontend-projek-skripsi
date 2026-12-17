"use client";

import { useState, useCallback, useMemo } from "react";
import { Icon } from "@/components/ui/icon";
import { StoreHeaderBanner } from "./store-header-banner";
import { BoosterCard } from "./booster-card";
import { ThemeCard } from "./theme-card";
import { AccessoryCard } from "./accessory-card";
import { FreeKoinTipCard } from "./free-gems-tip-card";
import { useCatalog } from "@/modules/gamification/features/store/hooks/queries/useCatalog";
import { usePurchase } from "@/modules/gamification/features/store/hooks/mutations/usePurchase";
import { useEquip } from "@/modules/gamification/features/store/hooks/mutations/useEquip";
import { useUseItem } from "@/modules/gamification/features/store/hooks/mutations/useUse";
import type { UICatalogItem } from "@/modules/gamification/features/store/types/store.types";

type CategoryFilter = "all" | "booster" | "theme" | "accessory" | "bundle";

const CATEGORY_TABS: { id: CategoryFilter; label: string; icon: string }[] = [
  { id: "all", label: "Semua Item", icon: "widgets" },
  { id: "booster", label: "Booster & Nyawa", icon: "favorite" },
  { id: "theme", label: "Tema Sandbox & Editor", icon: "code_blocks" },
  { id: "accessory", label: "Aksesoris & Badge", icon: "verified" },
  { id: "bundle", label: "Bundel Spesial", icon: "featured_play_list" },
];

type ToastType = "success" | "error" | "info";

interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
}

/**
 * Tampilan konten modular untuk Tab Toko / Bazaar.
 * Data dari backend via useCatalog, mutations via usePurchase/useEquip/useUseItem.
 * Desain sesuai referensi lofi pixel v2.
 */
export function TokoView() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const { data: catalog, isLoading, error, refetch } = useCatalog();
  const purchaseMutation = usePurchase();
  const equipMutation = useEquip();
  const useMutation = useUseItem();

  const coins = catalog?.coins ?? 0;
  const items = useMemo(() => catalog?.items ?? [], [catalog?.items]);

  // Filter items by category
  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return items;
    if (activeCategory === "bundle") return []; // Bundle disembunyikan, tidak dihapus
    return items.filter((item) => item.kind === activeCategory);
  }, [items, activeCategory]);

  // Group by kind
  const boosters = useMemo(
    () => filteredItems.filter((item) => item.kind === "booster"),
    [filteredItems],
  );
  const themes = useMemo(
    () => filteredItems.filter((item) => item.kind === "theme"),
    [filteredItems],
  );
  const accessories = useMemo(
    () => filteredItems.filter((item) => item.kind === "accessory"),
    [filteredItems],
  );

  const showToast = useCallback((type: ToastType, message: string) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const handlePurchase = useCallback(
    async (item: UICatalogItem) => {
      if (item.isOwned && item.kind !== "booster") {
        showToast("info", `${item.title} sudah dimiliki.`);
        return;
      }
      if (coins < item.price) {
        showToast(
          "error",
          `Koin tidak cukup untuk membeli ${item.title}! Butuh ${item.price} Koin, kamu punya ${coins}.`,
        );
        return;
      }

      const idempotencyKey = crypto.randomUUID();
      try {
        const result = await purchaseMutation.mutateAsync({
          item_slug: item.slug,
          idempotency_key: idempotencyKey,
        });
        const applied = result?.applied;
        if (applied === "hearts_unlimited") {
          showToast(
            "success",
            `Berhasil membeli ${item.title}! Nyawa tak terbatas aktif 60 menit.`,
          );
        } else {
          showToast(
            "success",
            `Berhasil membeli ${item.title}! Saldo: ${coins - item.price} Koin.`,
          );
        }
      } catch (err: unknown) {
        const axiosError = err as {
          response?: {
            status?: number;
            data?: { error?: { code?: string; message?: string } };
          };
        };
        const status = axiosError.response?.status;
        const errorCode = axiosError.response?.data?.error?.code;
        const errorMessage =
          axiosError.response?.data?.error?.message ??
          "Gagal membeli item. Coba lagi.";
        if (status === 409 && errorCode === "hearts_full") {
          showToast("error", errorMessage); // "Nyawa kamu masih penuh."
        } else {
          showToast("error", errorMessage);
        }
      }
    },
    [coins, purchaseMutation, showToast],
  );

  const handleEquip = useCallback(
    async (item: UICatalogItem) => {
      if (!item.canEquip) return;
      try {
        await equipMutation.mutateAsync(item.slug);
        showToast("success", `${item.title} dipakai!`);
      } catch (err: unknown) {
        const axiosError = err as {
          response?: {
            status?: number;
            data?: { error?: { code?: string; message?: string } };
          };
        };
        const errorMessage =
          axiosError.response?.data?.error?.message ?? "Gagal memakai item.";
        showToast("error", errorMessage);
      }
    },
    [equipMutation, showToast],
  );

  const handleUse = useCallback(
    async (item: UICatalogItem) => {
      if (!item.canUse) return;
      try {
        await useMutation.mutateAsync(item.slug);
        showToast("success", `${item.title} digunakan!`);
      } catch (err: unknown) {
        const axiosError = err as {
          response?: {
            status?: number;
            data?: { error?: { code?: string; message?: string } };
          };
        };
        const errorMessage =
          axiosError.response?.data?.error?.message ??
          "Gagal menggunakan item.";
        showToast("error", errorMessage);
      }
    },
    [useMutation, showToast],
  );

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-20">
        <div className="animate-pulse space-y-6">
          <div className="h-20 rounded-xl bg-surface-container-low" />
          <div className="h-12 rounded-xl bg-surface-container-low" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-48 rounded-xl bg-surface-container-low" />
            <div className="h-48 rounded-xl bg-surface-container-low" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-48 rounded-xl bg-surface-container-low" />
            <div className="h-48 rounded-xl bg-surface-container-low" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="h-48 rounded-xl bg-surface-container-low" />
            <div className="h-48 rounded-xl bg-surface-container-low" />
            <div className="h-48 rounded-xl bg-surface-container-low" />
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-20">
        <div className="flex items-center justify-center h-64 rounded-3xl border border-error/30 bg-surface-container-low/40">
          <div className="text-center text-error">
            <Icon name="error" className="text-[48px] mx-auto mb-4" />
            <p className="font-sans text-body-lg font-bold">
              Gagal memuat toko
            </p>
            <p className="mt-1 font-sans text-body-sm text-on-surface-variant">
              {error instanceof Error
                ? error.message
                : "Silakan refresh halaman atau coba lagi nanti."}
            </p>
            <button
              onClick={() => refetch()}
              className="mt-4 rounded-xl border border-secondary bg-secondary px-4 py-2 font-sans text-body-sm font-bold text-on-secondary hover:bg-secondary/90"
            >
              Coba Lagi
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-space-xl pb-20">
      {/* Toast Notifications */}
      <div className="fixed top-20 right-6 z-50 flex flex-col gap-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`animate-slide-in rounded-2xl border px-5 py-3 font-sans text-body-md font-bold shadow-[0_8px_24px_rgba(0,0,0,0.6)] ${
              toast.type === "success"
                ? "border-tertiary bg-surface-container-high text-tertiary"
                : toast.type === "error"
                  ? "border-error bg-surface-container-high text-error"
                  : "border-secondary bg-surface-container-high text-secondary"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>

      {/* Banner Header Toko */}
      <StoreHeaderBanner
        koinBalance={coins}
        onEarnKoin={() =>
          showToast("info", "Selesaikan misi dan naik level untuk dapat Koin!")
        }
      />

      {/* Kategori Tab Filter */}
      <section
        aria-label="Kategori Item Toko"
        className="flex items-center gap-space-xs overflow-x-auto pb-1 sm:gap-space-sm"
      >
        {CATEGORY_TABS.map((tab) => {
          if (tab.id === "bundle") return null; // Bundle disembunyikan
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-space-md py-2 font-sans text-body-sm font-bold uppercase tracking-wider transition-all active:translate-y-0.5 ${
                isActive
                  ? "border-b-[3px] border-primary bg-primary-container text-on-primary-container shadow-tactile-sm"
                  : "border border-surface-container-high bg-surface-container text-on-surface-variant hover:bg-surface-bright hover:text-on-surface shadow-tactile-xs"
              }`}
            >
              <Icon
                name={tab.icon}
                className={`text-[18px] ${
                  isActive ? "text-on-primary-container" : "text-outline"
                }`}
              />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </section>

      {/* SECTION 1: Booster Nyawa & Pelindung Streak */}
      {boosters.length > 0 && (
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
            {boosters.map((item) => (
              <BoosterCard
                key={item.slug}
                item={item}
                onBuy={handlePurchase}
                onUse={handleUse}
                isLoading={purchaseMutation.isPending || useMutation.isPending}
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2: Tema Visual Sandbox Editor */}
      {themes.length > 0 && (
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
            {themes.map((item) => (
              <ThemeCard
                key={item.slug}
                item={item}
                onBuy={handlePurchase}
                onEquip={handleEquip}
                isLoading={
                  purchaseMutation.isPending || equipMutation.isPending
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: Kosmetik Maskot & Gelar Papan Skor */}
      {accessories.length > 0 && (
        <section className="flex flex-col gap-space-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-tertiary-container/20 text-tertiary">
                <Icon name="diamond" className="text-[20px]" />
              </div>
              <h2 className="font-sans text-headline-sm font-bold text-on-surface">
                Aksesoris Avatar &amp; Badge
              </h2>
            </div>
            <span className="font-sans text-xs text-on-surface-variant">
              Pamerkan prestasimu ke sesama murid di liga
            </span>
          </div>

          <div className="grid grid-cols-1 gap-space-md md:grid-cols-3">
            {accessories.map((item) => (
              <AccessoryCard
                key={item.slug}
                item={item}
                onBuy={handlePurchase}
                onEquip={handleEquip}
                isLoading={
                  purchaseMutation.isPending || equipMutation.isPending
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {filteredItems.length === 0 && !isLoading && (
        <div className="text-center py-12 text-on-surface-variant">
          <Icon
            name="storefront"
            className="text-[48px] mx-auto mb-4 opacity-50"
          />
          <p className="font-sans text-body-lg">
            Tidak ada item di kategori ini
          </p>
          <p className="mt-1 font-sans text-body-sm">
            Coba pilih kategori lain atau cek lagi nanti.
          </p>
        </div>
      )}

      {/* SECTION 4: Tips Mendapatkan Koin Gratis */}
      <FreeKoinTipCard />
    </div>
  );
}
