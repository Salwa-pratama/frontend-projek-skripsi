"use client";

import { Icon } from "@/components/ui/icon";
import { useInventory } from "@/modules/gamification/features/store/hooks/queries/useInventory";
import { useEquip } from "@/modules/gamification/features/store/hooks/mutations/useEquip";
import { useUseItem } from "@/modules/gamification/features/store/hooks/mutations/useUse";
import type {
  UIInventoryItem,
  ItemEffect,
} from "@/modules/gamification/features/store/types/store.types";

interface InventoryCardProps {
  /** Optional custom className for the card container */
  className?: string;
}

/**
 * Kartu Inventori & Kosmetik Aktif di halaman Profil.
 * Menggunakan data real dari backend via useInventory hook.
 * Menampilkan item yang equipped (theme/accessory) dan active boosters,
 * dengan tombol Equip/Use untuk item yang belum terpasang.
 * Desain sesuai referensi lofi pixel v2.
 */
export function EquippedInventoryCard({ className = "" }: InventoryCardProps) {
  const { data: inventory, isLoading, error, refetch } = useInventory();
  const equipMutation = useEquip();
  const useMutation = useUseItem();

  const coins = inventory?.coins ?? 0;
  const items = inventory?.items ?? [];

  // Filter equipped/active items
  const equippedThemes = items.filter(
    (item) => item.kind === "theme" && item.equipped,
  );
  const equippedAccessories = items.filter(
    (item) => item.kind === "accessory" && item.equipped,
  );
  const activeBoosters = items.filter(
    (item) => item.kind === "booster" && item.isActive,
  );
  const availableBoosters = items.filter(
    (item) =>
      item.kind === "booster" &&
      !item.isActive &&
      item.quantity > 0 &&
      item.effect === "xp_boost",
  );
  const ownedThemes = items.filter(
    (item) => item.kind === "theme" && item.owned && !item.equipped,
  );
  const ownedAccessories = items.filter(
    (item) => item.kind === "accessory" && item.owned && !item.equipped,
  );

  // Loading skeleton
  if (isLoading) {
    return (
      <div
        className={`bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] ${className} animate-pulse`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded bg-surface-container-high" />
            <div className="h-6 w-40 rounded bg-surface-container-high" />
          </div>
          <div className="h-5 w-24 rounded bg-surface-container-high" />
        </div>
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="p-4 bg-surface-container-low rounded-2xl animate-pulse"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-surface-container-high" />
                <div className="space-y-2 flex-1">
                  <div className="h-5 w-32 bg-surface-container-high rounded" />
                  <div className="h-3 w-24 bg-surface-container-high rounded" />
                </div>
              </div>
              <div className="mt-3 h-8 w-32 bg-surface-container-high rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={`bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] ${className} border border-error/30`}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Icon name="inventory_2" className="text-tertiary text-[22px]" />
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Inventori Aktif
            </h2>
          </div>
          <button
            onClick={() => refetch()}
            className="px-3 py-1 rounded-xl border border-secondary bg-secondary text-on-secondary text-label-badge font-bold uppercase tracking-wider hover:bg-secondary/90"
          >
            Coba Lagi
          </button>
        </div>
        <div className="text-center py-4 text-error">
          <p className="font-body-md">Gagal memuat inventori</p>
          <p className="font-body-sm text-on-surface-variant mt-1">
            Silakan refresh halaman atau coba lagi nanti.
          </p>
        </div>
      </div>
    );
  }

  // Collect items to display: prioritize equipped, then active boosters, then owned
  const displayItems: UIInventoryItem[] = [
    ...equippedThemes,
    ...equippedAccessories,
    ...activeBoosters,
    ...availableBoosters,
    ...ownedThemes,
    ...ownedAccessories,
  ].slice(0, 3);

  const handleEquip = async (item: UIInventoryItem) => {
    // Can equip if owned, not equipped, and not a booster
    if (!item.owned || item.equipped || item.kind === "booster") return;
    try {
      await equipMutation.mutateAsync(item.slug);
    } catch (err: unknown) {
      const axiosError = err as {
        response?: { data?: { error?: { message?: string } } };
      };
      const message =
        axiosError.response?.data?.error?.message ?? "Gagal memakai item.";
      console.error(message);
    }
  };

  const handleUse = async (item: UIInventoryItem) => {
    // Can use if booster, owned, has quantity > 0, not currently active
    if (
      item.kind !== "booster" ||
      !item.owned ||
      (item.quantity ?? 0) <= 0 ||
      item.isActive
    )
      return;
    try {
      await useMutation.mutateAsync(item.slug);
    } catch (err: unknown) {
      const axiosError = err as {
        response?: { data?: { error?: { message?: string } } };
      };
      const message =
        axiosError.response?.data?.error?.message ?? "Gagal menggunakan item.";
      console.error(message);
    }
  };

  const getEffectLabel = (item: UIInventoryItem) => {
    switch (item.effect) {
      case "xp_boost":
        return "2x XP";
      case "hearts_refill":
        return "Isi Nyawa";
      case "hearts_unlimited":
        return "Nyawa ∞";
      case "streak_freeze":
        return "Bekukan Streak";
      default:
        return item.effect ?? "";
    }
  };

  const getEffectColor = (effect: ItemEffect) => {
    switch (effect) {
      case "xp_boost":
        return "bg-secondary text-on-secondary";
      case "hearts_refill":
        return "bg-error text-on-error";
      case "hearts_unlimited":
        return "bg-primary text-on-primary";
      case "streak_freeze":
        return "bg-tertiary text-on-tertiary";
      default:
        return "bg-surface-container-high text-on-surface-variant";
    }
  };

  return (
    <div
      className={`bg-surface-container p-6 rounded-3xl shadow-[0_6px_0_0_#041015] ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="inventory_2" className="text-tertiary text-[22px]" />
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Inventori Aktif
          </h2>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-headline-sm font-bold text-tertiary">
          <Icon name="diamond" filled className="text-[18px]" />
          <span>{coins.toLocaleString("id-ID")}</span>
        </div>
      </div>

      <div className="space-y-3">
        {displayItems.map((item) => (
          <div
            key={item.slug}
            className="p-3.5 bg-surface-container-low rounded-2xl flex items-center gap-3.5 border border-surface-container-high/40"
          >
            {/* Icon container with aura */}
            <div className="relative flex-shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-tactile-sm ${
                  item.kind === "theme"
                    ? "bg-primary/15 border border-primary/40"
                    : item.kind === "accessory"
                      ? "bg-tertiary/15 border border-tertiary/40"
                      : "bg-secondary/15 border border-secondary/40"
                }`}
              >
                <Icon
                  name={item.icon ?? "verified"}
                  className={`text-[26px] ${
                    item.kind === "theme"
                      ? "text-primary"
                      : item.kind === "accessory"
                        ? "text-tertiary"
                        : "text-secondary"
                  }`}
                />
              </div>

              {/* Status badge */}
              {item.equipped && (
                <span className="absolute -top-1 -right-1 rounded-full px-1.5 py-0.5 font-label-badge text-[9px] font-bold uppercase bg-primary text-on-primary">
                  Terpasang
                </span>
              )}
              {item.isActive && !item.equipped && (
                <span className="absolute -top-1 -right-1 rounded-full px-1.5 py-0.5 font-label-badge text-[9px] font-bold uppercase bg-tertiary text-on-tertiary">
                  Aktif
                </span>
              )}
            </div>

            {/* Item info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-body-md text-on-surface font-bold truncate">
                  {item.title}
                </h3>
                <span
                  className={`rounded-full px-2 py-0.5 font-label-badge text-[10px] ${getEffectColor(item.effect)}`}
                >
                  {getEffectLabel(item)}
                </span>
              </div>
              <p className="font-body-sm text-[12px] text-on-surface-variant mt-0.5 line-clamp-1">
                {item.description}
              </p>
              {item.kind === "booster" &&
                item.quantity !== undefined &&
                item.quantity > 0 && (
                  <p className="font-mono text-[11px] text-secondary mt-1">
                    Tersedia: {item.quantity}x
                  </p>
                )}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-1.5">
              {item.equipped ? (
                <button
                  type="button"
                  disabled
                  className="px-3 py-1.5 rounded-xl font-label-badge text-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 bg-tertiary-container text-on-tertiary-container shadow-tactile-xs cursor-default"
                >
                  <Icon name="check" className="text-[16px]" />
                  <span>Terpasang</span>
                </button>
              ) : item.owned && !item.equipped && item.kind !== "booster" ? (
                <button
                  type="button"
                  onClick={() => handleEquip(item)}
                  disabled={equipMutation.isPending}
                  className="px-3 py-1.5 rounded-xl font-label-badge text-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 bg-primary-container text-on-primary-container shadow-tactile hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {equipMutation.isPending ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <Icon name="check_circle" className="text-[16px]" />
                      <span>Pasang</span>
                    </>
                  )}
                </button>
              ) : item.kind === "booster" &&
                item.owned &&
                (item.quantity ?? 0) > 0 &&
                !item.isActive ? (
                <button
                  type="button"
                  onClick={() => handleUse(item)}
                  disabled={useMutation.isPending}
                  className="px-3 py-1.5 rounded-xl font-label-badge text-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 bg-tertiary-container text-on-tertiary-container shadow-tactile hover:bg-tertiary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {useMutation.isPending ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <Icon name="play_arrow" className="text-[16px]" />
                      <span>Gunakan</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="px-3 py-1.5 rounded-xl font-label-badge text-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 bg-surface-container-high hover:bg-surface-bright text-on-surface shadow-tactile-xs cursor-not-allowed opacity-60"
                >
                  <Icon name="info" className="text-[16px]" />
                  <span>Sudah Dimiliki</span>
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
        <span className="font-sans text-body-sm text-on-surface-variant">
          Saldo Koin
        </span>
        <div className="flex items-center gap-1.5 font-mono text-headline-sm font-bold text-tertiary">
          <Icon name="diamond" filled className="text-[18px]" />
          <span>{coins.toLocaleString("id-ID")}</span>
        </div>
      </div>
    </div>
  );
}
