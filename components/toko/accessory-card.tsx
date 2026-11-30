"use client";

import { Icon } from "@/components/ui/icon";
import type { AccessoryItem } from "./types";

type AccessoryCardProps = {
  item: AccessoryItem;
  onBuy?: (item: AccessoryItem) => void;
};

/**
 * Kartu Item Badge Gelar, Skin Avatar Maskot, dan Bundel Spesial.
 */
export function AccessoryCard({ item, onBuy }: AccessoryCardProps) {
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-md shadow-tactile transition-all hover:-translate-y-1">
      <div className="flex flex-col gap-space-sm">
        {/* Visual Box Container */}
        <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-surface-container-high/60 bg-surface-container-low">
          {item.isBundle ? (
            /* Multi-icon visual untuk Bundel Spesial */
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-error shadow-tactile-xs">
                <Icon name="favorite" filled className="text-[24px]" />
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-secondary shadow-tactile-xs">
                <Icon name="science" filled className="text-[24px]" />
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-container text-tertiary shadow-tactile-xs">
                <Icon name="ac_unit" filled className="text-[24px]" />
              </div>
            </div>
          ) : (
            /* Single icon dengan ambient aura */
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-surface-container-high bg-surface-container shadow-tactile-sm transition-transform group-hover:scale-105">
              <Icon
                name={item.icon ?? "verified"}
                className={`text-[40px] ${
                  item.badge === "LEGENDARY"
                    ? "text-tertiary"
                    : "text-secondary"
                }`}
              />
            </div>
          )}

          {/* Badges di sudut */}
          <div className="absolute right-2 top-2 flex flex-col items-end gap-1">
            {item.badge && (
              <span
                className={`rounded-full px-2 py-0.5 font-sans text-[10px] font-black uppercase tracking-wider ${
                  item.badge === "LEGENDARY"
                    ? "bg-error text-on-error"
                    : "bg-secondary text-on-secondary shadow-tactile-xs"
                }`}
              >
                {item.badge}
              </span>
            )}
            {item.discountBadge && (
              <span className="rounded-full bg-secondary px-2 py-0.5 font-sans text-[10px] font-black uppercase text-on-secondary shadow-tactile-xs">
                {item.discountBadge}
              </span>
            )}
            {item.categoryTag && (
              <span className="rounded-full bg-surface-container-high px-2 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-outline">
                {item.categoryTag}
              </span>
            )}
          </div>

          {item.isBundle && (
            <span className="absolute bottom-2 right-2 rounded-md bg-surface-container-high/90 px-2 py-0.5 font-mono text-[10px] font-bold text-secondary">
              3-in-1 Kit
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

      {/* Footer Harga & Tombol Aksi */}
      <div className="mt-space-md flex flex-col gap-space-xs border-t border-surface-container-high/60 pt-space-sm">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-on-surface-variant">Harga:</span>
          <div className="flex items-center gap-2">
            {item.oldPrice && (
              <span className="font-mono text-xs text-outline line-through">
                {item.oldPrice}
              </span>
            )}
            <div className="flex items-center gap-1 font-mono font-bold text-tertiary">
              <Icon name="diamond" filled className="text-[14px]" />
              <span>{item.price}</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onBuy?.(item)}
          className={`flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider shadow-tactile transition-all active:translate-y-[2px] active:border-b-[1px] active:shadow-none ${
            item.isBundle
              ? "border-b-[3px] border-[#00285c] bg-primary text-on-primary hover:brightness-110"
              : "border border-surface-container-high bg-surface-container-high text-on-surface hover:bg-surface-bright"
          }`}
        >
          <Icon
            name={item.isBundle ? "shopping_bag" : "redeem"}
            className="text-[16px]"
          />
          <span>{item.isBundle ? "Beli Bundel" : "Buka Item"}</span>
        </button>
      </div>
    </div>
  );
}
