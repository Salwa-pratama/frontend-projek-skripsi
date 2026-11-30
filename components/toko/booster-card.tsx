"use client";

import { Icon } from "@/components/ui/icon";
import type { BoosterItem } from "./types";

type BoosterCardProps = {
  item: BoosterItem;
  onBuy?: (item: BoosterItem) => void;
};

/**
 * Kartu Item Booster & Daya Tahan Belajar (Nyawa, Streak Freeze, 2x XP, dsb).
 */
export function BoosterCard({ item, onBuy }: BoosterCardProps) {
  const isHeart = item.icon === "favorite";

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-md shadow-tactile transition-all hover:-translate-y-1">
      <div className="flex flex-col gap-space-sm">
        {/* Visual Box Container */}
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-xl border border-surface-container-high/60 bg-surface-container-low">
          <div
            className={`absolute inset-0 bg-radial ${
              isHeart ? "from-error/15" : "from-tertiary/15"
            } to-transparent`}
          />

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-surface-container-high bg-surface-container shadow-tactile-sm transition-transform group-hover:scale-105">
            <Icon
              name={item.icon}
              filled
              className={`text-[36px] ${
                isHeart
                  ? "text-error"
                  : item.icon === "ac_unit"
                    ? "text-tertiary"
                    : item.icon === "science"
                      ? "text-secondary"
                      : "text-primary"
              }`}
            />
          </div>

          {/* Badges / Status Chips */}
          {item.badge && (
            <span
              className={`absolute right-2 top-2 rounded-full px-2 py-0.5 font-sans text-[11px] font-bold uppercase tracking-wider ${
                item.badgeTone === "error"
                  ? "bg-error text-on-error"
                  : item.badgeTone === "secondary"
                    ? "bg-secondary text-on-secondary shadow-tactile-xs"
                    : item.badgeTone === "primary"
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-high text-on-surface-variant"
              }`}
            >
              {item.badge}
            </span>
          )}

          {item.stockStatus && (
            <span className="absolute bottom-2 left-2 rounded bg-surface-container-high/90 px-1.5 py-0.5 font-mono text-[10px] text-tertiary">
              {item.stockStatus}
            </span>
          )}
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

      {/* Footer Harga & Tombol Beli */}
      <div className="mt-space-md flex flex-col gap-space-xs border-t border-surface-container-high/60 pt-space-sm">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-on-surface-variant">Harga:</span>
          <div className="flex items-center gap-1 font-mono font-bold text-tertiary">
            <Icon name="diamond" filled className="text-[14px]" />
            <span>{item.price}</span>
          </div>
        </div>

        {item.isMaxStock ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-low py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-outline opacity-60"
          >
            <Icon name="check" className="text-[16px]" />
            <span>Nyawa Masih Penuh</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onBuy?.(item)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-[#00285c] bg-primary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:bg-primary active:translate-y-[2px] active:border-b-[1px] active:shadow-none"
          >
            <Icon name="shopping_cart" className="text-[16px]" />
            <span>Beli Item</span>
          </button>
        )}
      </div>
    </div>
  );
}
