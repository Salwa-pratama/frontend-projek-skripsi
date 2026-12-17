import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { ctaHighlights, landingStats } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

const toneStyles = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
} as const;

/** Banner CTA penutup dengan tombol tactile — v2 Lofi Pixel. */
export function CtaSection() {
  return (
    <section className="w-full py-space-2xl">
      <Container>
        <div className="relative flex flex-col items-center gap-space-md overflow-hidden rounded-2xl bg-linear-to-r from-surface-container-high via-surface-container to-surface-container-high p-space-xl text-center shadow-tactile-xl md:p-space-2xl">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 bg-primary/20 blur-3xl" />

          <Badge
            tone="secondary"
            icon="bolt"
            className="rounded-full bg-surface-container-lowest py-space-xs"
          >
            100% Gratis Untuk Memulai
          </Badge>

          <h2 className="max-w-2xl text-display-hero-mobile font-black leading-tight text-on-surface md:text-display-hero">
            Siap Menulis Kode Python Pertamamu Hari Ini?
          </h2>

          <p className="max-w-xl text-body-lg text-on-surface-variant">
            Tanpa perlu instalasi software. Mulai dari {landingStats[0].value}{" "}
            bab terstruktur, kerjakan misi pertamamu, dan rasakan bagaimana
            koding bisa terasa seasyik bermain game RPG.
          </p>

          <div className="flex w-full flex-col items-center justify-center gap-space-md pt-space-sm sm:flex-row">
            <ButtonLink
              href="/daftar"
              variant="gold"
              size="lg"
              className="w-full sm:w-auto"
            >
              <Icon name="rocket_launch" className="text-[24px]" />
              <span>Daftar Akun Gratis Sekarang</span>
            </ButtonLink>
            <ButtonLink
              href="/#roadmap"
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Lihat Semua Silabus</span>
            </ButtonLink>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-space-lg pt-space-md text-body-sm text-on-surface-variant">
            {ctaHighlights.map((item) => (
              <span key={item.label} className="flex items-center gap-1.5">
                <Icon
                  name={item.icon}
                  className={cn("text-[18px]", toneStyles[item.tone])}
                />
                {item.label}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
