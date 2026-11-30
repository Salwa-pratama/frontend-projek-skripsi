"use client";

import { Icon } from "@/components/ui/icon";
import type { ThemeItem } from "./types";

type ThemeCardProps = {
  theme: ThemeItem;
  onSelect?: (theme: ThemeItem) => void;
};

/**
 * Kartu Tema Visual Code Sandbox & Editor dengan jendela preview kode mini.
 */
export function ThemeCard({ theme, onSelect }: ThemeCardProps) {
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-surface-container-high/80 bg-surface-container p-space-md shadow-tactile transition-all hover:-translate-y-1">
      <div className="flex flex-col gap-space-sm">
        {/* Jendela Preview Editor Miniatur */}
        <div
          className={`relative flex h-36 w-full flex-col overflow-hidden rounded-xl border font-mono text-[11px] shadow-inner ${theme.palette.bg} ${theme.palette.border}`}
        >
          {/* Header Editor Mini */}
          <div
            className={`flex h-7 items-center justify-between border-b px-2.5 ${theme.palette.header} ${theme.palette.border}`}
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-tertiary" />
              <span className="font-bold text-on-surface">
                {theme.fileName}
              </span>
            </div>
            <span className="text-[10px] text-outline">
              {theme.versionLabel}
            </span>
          </div>

          {/* Cuplikan Kode Miniatur */}
          <div className="flex-1 overflow-hidden p-2.5 leading-relaxed">
            <pre
              className={`whitespace-pre font-mono ${theme.palette.codeColor}`}
            >
              {theme.codeSnippet}
            </pre>
          </div>

          {/* Badge Tag Tema di Pojok Bawah */}
          <div className="flex items-center justify-between border-t border-surface-container-high/40 px-2 py-0.5 text-[9px] uppercase tracking-wider text-outline">
            <span>{theme.themeTag}</span>
            {theme.badge && (
              <span className="rounded bg-primary-container px-1 text-[8px] font-bold text-on-primary-container">
                {theme.badge}
              </span>
            )}
          </div>
        </div>

        {/* Info Judul & Deskripsi */}
        <div className="flex flex-col gap-1">
          <h3 className="font-sans text-headline-sm font-bold text-on-surface">
            {theme.title}
          </h3>
          <p className="line-clamp-2 font-sans text-body-sm leading-relaxed text-on-surface-variant">
            {theme.description}
          </p>
        </div>
      </div>

      {/* Footer Harga & Aksi Buka/Terapkan */}
      <div className="mt-space-md flex flex-col gap-space-xs border-t border-surface-container-high/60 pt-space-sm">
        <div className="flex items-center justify-between text-body-sm">
          <span className="text-on-surface-variant">
            {theme.isActive ? "Status:" : "Harga:"}
          </span>
          {theme.isActive ? (
            <span className="font-sans text-xs font-bold text-tertiary">
              SUDAH DIMILIKI
            </span>
          ) : (
            <div className="flex items-center gap-1 font-mono font-bold text-tertiary">
              <Icon name="diamond" filled className="text-[14px]" />
              <span>{theme.price}</span>
            </div>
          )}
        </div>

        {theme.isActive ? (
          <button
            type="button"
            disabled
            className="flex w-full cursor-default items-center justify-center gap-1.5 rounded-xl border border-tertiary/40 bg-surface-container-low py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-tertiary shadow-tactile-xs"
          >
            <Icon name="check" className="text-[16px]" />
            <span>Terpasang / Aktif</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onSelect?.(theme)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-high py-2.5 font-sans text-label-badge font-bold uppercase tracking-wider text-on-surface shadow-tactile-xs transition-all hover:bg-surface-bright active:translate-y-0.5"
          >
            <Icon name="palette" className="text-[16px] text-tertiary" />
            <span>Buka Tema</span>
          </button>
        )}
      </div>
    </div>
  );
}
