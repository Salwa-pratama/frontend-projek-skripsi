"use client";

import { Icon } from "@/components/ui/icon";
import type { UICatalogItem } from "@/modules/gamification/features/store/types/store.types";

type AccessoryCardProps = {
  item: UICatalogItem;
  onBuy?: (item: UICatalogItem) => void;
  onEquip?: (item: UICatalogItem) => void;
  isLoading?: boolean;
};

/**
 * Kartu Item Badge Gelar, Skin Avatar Maskot, dan Aksesoris.
 * Data dari backend via UICatalogItem (kind === "accessory").
 * Bundle disembunyikan di TokoView, jadi tidak perlu handle bundle di sini.
 * Desain sesuai referensi lofi pixel v2.
 */
export function AccessoryCard({
  item,
  onBuy,
  onEquip,
  isLoading,
}: AccessoryCardProps) {
  const isOwned = item.isOwned;
  const isEquipped = item.isEquipped;
  const canEquip = item.canEquip;

  // Determine tier-like styling based on price or other properties
  const isPremium = item.price >= 1000;

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-md shadow-tactile transition-all hover:-translate-y-1">
      <div className="flex flex-col gap-space-sm">
        {/* Visual Box Container */}
        <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-surface-container-high/60 bg-surface-container-low">
          {/* Single icon dengan ambient aura */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-surface-container-high bg-surface-container shadow-tactile-sm transition-transform group-hover:scale-105">
            <Icon
              name={item.icon ?? "verified"}
              className={`text-[40px] ${isPremium ? "text-tertiary" : "text-secondary"}`}
            />
          </div>

          {/* Premium badge */}
          {isPremium && (
            <div className="absolute right-2 top-2">
              <span className="rounded-full px-2 py-0.5 font-sans text-[10px] font-black uppercase tracking-wider bg-yellow-600 text-on-secondary">
                Premium
              </span>
            </div>
          )}

          {/* Owned/Equipped badge */}
          <div className="absolute left-2 bottom-2">
            {isEquipped && (
              <span className="rounded-full px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider bg-primary text-on-primary">
                Terpasang
              </span>
            )}
            {isOwned && !isEquipped && (
              <span className="rounded-full px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider bg-secondary-container text-on-secondary-container">
                Dimiliki
              </span>
            )}
          </div>
        </div>

        {/* Info Judul & Deskripsi */}
        <div className="flex flex-col gap-1">
          <h3 className="font-sans text-headline-sm font-bold text-on-surface">
            {item.title}
          </h3>
          <p className="line-clamp-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
            {item.description}
          </p>
        </div>
      </div>

      {/* Footer Harga & Aksi */}
      <div className="mt-space-md flex flex-col gap-space-xs border-t border-surface-container-high/60 pt-space-sm">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-on-surface-variant">Harga:</span>
          <div className="flex items-center gap-1 font-mono font-bold text-tertiary">
            <Icon name="diamond" filled className="text-[14px]" />
            <span>{item.price.toLocaleString("id-ID")}</span>
            <span className="text-on-surface-variant">Koin</span>
          </div>
        </div>

        {isEquipped ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-default items-center justify-center gap-1.5 rounded-xl border border-tertiary/40 bg-tertiary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-tertiary-container shadow-tactile-xs"
          >
            <Icon name="check" className="text-[16px]" />
            <span>Terpasang</span>
          </button>
        ) : isOwned && canEquip && onEquip ? (
          <button
            type="button"
            onClick={() => onEquip(item)}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-tertiary bg-tertiary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-tertiary-container shadow-tactile transition-all hover:bg-tertiary active:translate-y-[2px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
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
        ) : isOwned && !canEquip ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-low py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-outline opacity-60"
          >
            <Icon name="info" className="text-[16px]" />
            <span>Sudah Dimiliki</span>
          </button>
        ) : onBuy ? (
          <button
            type="button"
            onClick={() => onBuy(item)}
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-[#00285c] bg-primary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:bg-primary active:translate-y-[2px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <Icon name="shopping_cart" className="text-[16px]" />
                <span>Beli</span>
              </>
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}
