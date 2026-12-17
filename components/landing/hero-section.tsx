import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { HeroCodePreview } from "@/components/landing/hero-code-preview";
import { landingStats } from "@/lib/landing-content";

/** Hero utama landing page — v2 Lofi Pixel. */
export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden px-gutter md:px-margin-desktop py-space-xl lg:py-space-2xl lofi-pixel-grid border-b-2 border-outline-variant">
      {/* Ambient Soft Dusk Blobs */}
      <div className="pointer-events-none absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-[30rem] w-[30rem] rounded-full bg-secondary/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-tertiary/5 blur-3xl" />

      <Container className="relative z-10 grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
        <div className="flex flex-col gap-space-md text-left lg:col-span-7">
          <div className="inline-flex w-fit items-center gap-space-xs rounded-full bg-surface-container-high px-space-sm py-space-xs shadow-tactile-sm">
            <span className="text-sm">🐍</span>
            <span className="text-label-badge font-extrabold uppercase tracking-wider text-secondary">
              Belajar dari Dokumentasi Resmi
            </span>
            <span className="ml-1 h-2 w-2 animate-ping rounded-full bg-tertiary" />
          </div>

          <h1 className="text-display-hero-mobile font-black leading-tight tracking-tight text-on-surface md:text-display-hero">
            Taklukkan Coding{" "}
            <span className="bg-linear-to-r from-primary to-tertiary bg-clip-text text-transparent">
              Python
            </span>{" "}
            Seperti Bermain Game RPG
          </h1>

          <p className="max-w-2xl text-body-lg leading-relaxed text-on-surface-variant">
            Bangun kebiasaan belajar harian, selesaikan misi koding interaktif,
            dan validasi kode Python langsung di browser. Materi disusun dari
            dokumentasi resmi CPython {landingStats[3].value}.
          </p>

          <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
            <ButtonLink href="/daftar" size="lg" variant="primary">
              <Icon
                name="swords"
                className="text-[22px] transition-transform group-hover:rotate-12"
              />
              <span>Mulai Petualangan Gratis</span>
            </ButtonLink>
            <ButtonLink href="/#roadmap" variant="secondary" size="lg">
              <Icon name="alt_route" className="text-[20px] text-tertiary" />
              <span>Jelajahi Jalur Belajar</span>
            </ButtonLink>
          </div>

          <div className="flex flex-wrap items-center gap-space-md pt-space-sm text-body-sm text-on-surface-variant">
            <span className="flex items-center gap-1">
              <Icon name="verified" className="text-[18px] text-secondary" />
              Dokumentasi resmi CPython
            </span>
            <span className="hidden h-4 w-px bg-outline-variant sm:block" />
            <span className="flex items-center gap-1">
              <Icon name="route" className="text-[18px] text-primary" />
              {landingStats[0].value} bab • {landingStats[1].value} episode
            </span>
            <span className="flex items-center gap-1">
              <Icon name="terminal" className="text-[18px] text-tertiary" />
              {landingStats[2].value} misi kode
            </span>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <HeroCodePreview />
        </div>
      </Container>
    </section>
  );
}
