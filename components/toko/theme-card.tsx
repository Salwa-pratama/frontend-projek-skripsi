"use client";

import { Icon } from "@/components/ui/icon";
import type { UICatalogItem } from "@/modules/gamification/features/store/types/store.types";

type ThemeCardProps = {
  item: UICatalogItem;
  onBuy?: (item: UICatalogItem) => void;
  onEquip?: (item: UICatalogItem) => void;
  isLoading?: boolean;
};

/**
 * Kartu Tema Visual Code Sandbox & Editor dengan jendela preview kode mini.
 * Data dari backend via UICatalogItem (kind === "theme").
 * Desain sesuai referensi lofi pixel v2.
 */
export function ThemeCard({ item, onBuy, onEquip, isLoading }: ThemeCardProps) {
  const isOwned = item.isOwned;
  const isEquipped = item.isEquipped;
  const canEquip = item.canEquip;

  // Default palette for themes - backend doesn't send palette
  const palette = {
    bg: "bg-surface-container",
    border: "border-surface-container-high",
    header: "bg-surface-container-low",
    codeColor: "text-on-surface",
    keywordColor: "text-primary",
    stringColor: "text-tertiary",
    commentColor: "text-outline",
  };

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-md shadow-tactile transition-all hover:-translate-y-1">
      <div className="flex flex-col gap-space-sm">
        {/* Jendela Preview Editor Miniatur */}
        <div
          className={`relative flex h-36 w-full flex-col overflow-hidden rounded-xl border font-mono text-[11px] shadow-inner ${palette.bg} ${palette.border}`}
        >
          {/* Header Editor Mini */}
          <div
            className={`flex h-7 items-center justify-between border-b px-2.5 ${palette.header} ${palette.border}`}
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-tertiary" />
              <span className="font-bold text-on-surface">{item.title}</span>
            </div>
            <span className="text-[10px] text-outline">
              {item.kind === "theme" ? "Tema" : "Item"}
            </span>
          </div>

          {/* Cuplikan Kode Miniatur */}
          <div className="flex-1 overflow-hidden p-2.5 leading-relaxed">
            <pre className={`whitespace-pre font-mono ${palette.codeColor}`}>
              {item.description}
            </pre>
          </div>

          {/* Badge Status di Pojok Bawah */}
          <div className="flex items-center justify-between border-t border-surface-container-high/40 px-2 py-0.5 text-[9px] uppercase tracking-wider text-outline">
            <span>Tema Sandbox</span>
            {isOwned && (
              <span
                className={`rounded px-1 text-[8px] font-bold ${
                  isEquipped
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-secondary-container text-on-secondary-container"
                }`}
              >
                {isEquipped ? "TERPASANG" : "DIMILIKI"}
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

      {/* Footer Harga & Aksi Beli/Equip */}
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
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border-b-[3px] border-[#004979] bg-primary-container py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-primary-container shadow-tactile transition-all hover:bg-primary active:translate-y-[2px] active:border-b-[1px] active:shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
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
