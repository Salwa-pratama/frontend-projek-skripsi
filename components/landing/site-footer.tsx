import Link from "next/link";
import { Brand } from "@/components/ui/brand";
import { Container } from "@/components/ui/container";
import { footerGroups } from "@/lib/landing-content";
import { curriculum } from "@/lib/curriculum";

/** Footer landing page — v2 Lofi Pixel. */
export function SiteFooter() {
  // Static build: jangan pakai new Date() saat prerender (Next cacheComponents).
  const year = 2026;

  return (
    <footer className="mt-space-2xl w-full border-t-2 border-outline-variant bg-surface-container-low">
      <Container className="py-space-2xl">
        <div className="mb-space-2xl grid grid-cols-1 gap-space-xl md:grid-cols-5">
          <div className="flex flex-col gap-space-md md:col-span-2">
            <Brand />
            <p className="max-w-md text-body-md text-on-surface-variant">
              Ekosistem belajar Python interaktif dengan jalur petualangan,
              tantangan koding riil, dan progres yang tersimpan otomatis.
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-space-sm">
              <h4 className="text-headline-sm font-bold text-on-surface">
                {group.title}
              </h4>
              <div className="flex flex-col gap-space-xs">
                {group.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-body-sm text-on-surface-variant transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-space-sm rounded-xl bg-surface-container-lowest/50 px-space-lg py-space-md text-center sm:flex-row sm:text-left">
          <p className="text-body-sm text-on-surface-variant">
            © {year} PyJourney. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-space-xs font-mono text-code-md text-on-surface-variant">
            <span className="h-2 w-2 animate-pulse rounded-full bg-secondary" />
            <span>Kurikulum Python {curriculum.pythonVersion}</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
