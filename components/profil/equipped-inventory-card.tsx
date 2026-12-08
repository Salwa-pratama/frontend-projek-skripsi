"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { useInventory } from "@/modules/gamification/features/store/hooks/queries/useInventory";
import { useEquip } from "@/modules/gamification/features/store/hooks/mutations/useEquip";
import { useUseItem } from "@/modules/gamification/features/store/hooks/mutations/useUse";
import type { UIInventoryItem, StoreItemKind } from "@/modules/gamification/features/store/types/store.types";

interface InventoryCardProps {
  /** Optional custom className for the card container */
  className?: string;
}

/**
 * Kartu Inventori & Kosmetik Aktif di halaman Profil.
 * Menggunakan data real dari backend via useInventory hook.
 * Menampilkan item yang equipped (theme/accessory) dan active boosters,
 * dengan tombol Equip/Use untuk item yang belum terpasang.
 */
export function EquippedInventoryCard({ className = "" }: InventoryCardProps) {
  const { data: inventory, isLoading, error, refetch } = useInventory();
  const equipMutation = useEquip();
  const useMutation = useUseItem();

  const coins = inventory?.coins ?? 0;
  const items = inventory?.items ?? [];

  // Filter equipped/active items
  const equippedThemes = items.filter(
    (item) => item.kind === "theme" && item.equipped
  );
  const equippedAccessories = items.filter(
    (item) => item.kind === "accessory" && item.equipped
  );
  const activeBoosters = items.filter(
    (item) => item.kind === "booster" && item.isActive
  );
  const availableBoosters = items.filter(
    (item) => item.kind === "booster" && !item.isActive && item.quantity > 0 && item.effect === "xp_boost"
  );
  const ownedThemes = items.filter(
    (item) => item.kind === "theme" && item.owned && !item.equipped
  );
  const ownedAccessories = items.filter(
    (item) => item.kind === "accessory" && item.owned && !item.equipped
  );

  // Loading skeleton
  if (isLoading) {
    return (
      <div className={`bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] ${className} animate-pulse`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded bg-surface-container-high" />
            <div className="h-6 w-40 rounded bg-surface-container-high" />
          </div>
          <div className="h-5 w-24 rounded bg-surface-container-high" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="h-20 bg-surface-container-low rounded-2xl" />
          <div className="h-20 bg-surface-container-low rounded-2xl" />
          <div className="h-20 bg-surface-container-low rounded-2xl" />
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={`bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="backpack" className="text-secondary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Inventori &amp; Kosmetik Aktif
            </h2>
          </div>
          <Link
            href="/home/toko"
            className="font-label-badge text-xs text-primary uppercase tracking-wider hover:underline"
          >
            Buka Toko
          </Link>
        </div>
        <div className="text-center py-6 text-error">
          <Icon name="error" className="text-[32px] mx-auto mb-2" />
          <p className="font-sans text-body-sm">Gagal memuat inventori</p>
          <button
            onClick={() => refetch()}
            className="mt-2 rounded-xl border border-secondary bg-secondary px-3 py-1.5 font-sans text-label-badge font-bold text-on-secondary hover:bg-secondary/90"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  const getKindIcon = (kind: StoreItemKind) => {
    switch (kind) {
      case "theme":
        return "palette";
      case "accessory":
        return "verified";
      case "booster":
        return "bolt";
    }
  };

  const getKindColor = (kind: StoreItemKind) => {
    switch (kind) {
      case "theme":
        return "text-primary";
      case "accessory":
        return "text-tertiary";
      case "booster":
        return "text-secondary";
    }
  };

  const getKindBg = (kind: StoreItemKind) => {
    switch (kind) {
      case "theme":
        return "bg-primary-container/20";
      case "accessory":
        return "bg-tertiary-container/20";
      case "booster":
        return "bg-secondary-container/20";
    }
  };

  const formatTimeRemaining = (ms: number | null) => {
    if (!ms || ms <= 0) return "Berakhir";
    const minutes = Math.ceil(ms / 60000);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const handleEquip = async (item: UIInventoryItem) => {
    if (item.kind !== "theme" && item.kind !== "accessory") return;
    try {
      await equipMutation.mutateAsync(item.slug);
    } catch (err) {
      const axiosError = err as { response?: { status?: number; data?: { error?: { code?: string; message?: string } } } };
      const errorMessage = axiosError.response?.data?.error?.message ?? "Gagal memakai item.";
      console.error("Equip failed:", errorMessage);
      // Could add toast here if needed
    }
  };

  const handleUse = async (item: UIInventoryItem) => {
    if (item.kind !== "booster") return;
    try {
      await useMutation.mutateAsync(item.slug);
    } catch (err) {
      const axiosError = err as { response?: { status?: number; data?: { error?: { code?: string; message?: string } } } };
      const errorMessage = axiosError.response?.data?.error?.message ?? "Gagal menggunakan item.";
      console.error("Use failed:", errorMessage);
      // Could add toast here if needed
    }
  };

  // Build display slots - max 3 visible
  const displayItems: Array<{
    item: UIInventoryItem;
    slotType: "equipped" | "active" | "available" | "owned";
  }> = [
    ...equippedThemes.map((item) => ({ item, slotType: "equipped" as const })),
    ...equippedAccessories.map((item) => ({ item, slotType: "equipped" as const })),
    ...activeBoosters.map((item) => ({ item, slotType: "active" as const })),
    ...availableBoosters.slice(0, 1).map((item) => ({ item, slotType: "available" as const })),
    ...ownedThemes.slice(0, 1).map((item) => ({ item, slotType: "owned" as const })),
    ...ownedAccessories.slice(0, 1).map((item) => ({ item, slotType: "owned" as const })),
  ].slice(0, 3);

  // If no items at all, show empty state
  if (items.length === 0) {
    return (
      <div className={`bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] ${className}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="backpack" className="text-secondary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Inventori &amp; Kosmetik Aktif
            </h2>
          </div>
          <Link
            href="/home/toko"
            className="font-label-badge text-xs text-primary uppercase tracking-wider hover:underline"
          >
            Buka Toko
          </Link>
        </div>
        <div className="text-center py-8 text-on-surface-variant">
          <Icon name="backpack" className="text-[40px] mx-auto mb-3 opacity-50" />
          <p className="font-sans text-body-md">Inventori kosong</p>
          <p className="mt-1 font-sans text-body-sm">
            Beli item di Toko untuk memulai koleksimu!
          </p>
          <Link
            href="/home/toko"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border-b-[3px] border-[#00285c] bg-primary-container px-4 py-2 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile hover:bg-primary"
          >
            <Icon name="storefront" className="text-[16px]" />
            <span>Buka Toko</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="backpack" className="text-secondary text-[22px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Inventori &amp; Kosmetik Aktif
          </h2>
        </div>
        <Link
          href="/home/toko"
          className="font-label-badge text-xs text-primary uppercase tracking-wider hover:underline"
        >
          Buka Toko
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {displayItems.map(({ item, slotType }) => (
          <div
            key={`${item.slug}-${slotType}`}
            className="bg-surface-container-low p-3.5 rounded-2xl flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${getKindBg(item.kind)} ${getKindColor(item.kind)}`}
              >
                <Icon name={item.icon ?? getKindIcon(item.kind)} className="text-[20px]" />
              </div>
              {slotType === "active" && item.timeRemaining && (
                <span className="font-mono text-[10px] text-tertiary bg-surface-container-high px-1.5 py-0.5 rounded">
                  {formatTimeRemaining(item.timeRemaining)}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <span
                className={`font-label-badge text-[10px] uppercase block ${getKindColor(item.kind)}`}
              >
                {slotType === "equipped"
                  ? "Terpasang"
                  : slotType === "active"
                    ? "Aktif"
                    : slotType === "available"
                      ? "Tersedia"
                      : "Dimiliki"}
              </span>
              <p className="font-body-sm text-on-surface font-bold truncate">
                {item.title}
              </p>
              {item.kind === "booster" && item.quantity > 1 && (
                <p className="font-mono text-[11px] text-on-surface-variant">
                  {item.quantity}x
                </p>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex gap-1.5 mt-1">
              {slotType === "owned" && (item.kind === "theme" || item.kind === "accessory") && (
                <button
                  type="button"
                  onClick={() => handleEquip(item)}
                  disabled={equipMutation.isPending}
                  className="flex-1 rounded-xl border border-secondary bg-secondary px-2 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-on-secondary shadow-tactile-xs transition-all hover:bg-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {equipMutation.isPending ? "..." : "Pasang"}
                </button>
              )}
              {slotType === "available" && item.kind === "booster" && (
                <button
                  type="button"
                  onClick={() => handleUse(item)}
                  disabled={useMutation.isPending}
                  className="flex-1 rounded-xl border-b-[3px] border-tertiary bg-tertiary-container px-2 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-on-tertiary-container shadow-tactile transition-all hover:bg-tertiary active:translate-y-[1px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {useMutation.isPending ? "..." : "Gunakan"}
                </button>
              )}
            </div>
          </div>
        ))}

        {/* Fill empty slots if less than 3 items */}
        {displayItems.length < 3 && (
          <>
            {Array.from({ length: 3 - displayItems.length }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="bg-surface-container-low p-3.5 rounded-2xl flex items-center justify-center border border-dashed border-surface-container-high"
              >
                <span className="font-label-badge text-xs text-outline uppercase">
                  Slot Kosong
                </span>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Koin balance footer */}
      <div className="mt-4 flex items-center justify-between border-t border-surface-container-high/40 pt-3">
        <span className="font-sans text-body-sm text-on-surface-variant">Saldo Koin</span>
        <div className="flex items-center gap-1.5 font-mono text-headline-sm font-bold text-tertiary">
          <Icon name="diamond" filled className="text-[18px]" />
          <span>{coins.toLocaleString("id-ID")}</span>
        </div>
      </div>
    </div>
  );
}