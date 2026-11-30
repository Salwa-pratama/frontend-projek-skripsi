import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { chapters, curriculum } from "@/lib/curriculum";
import { cn } from "@/lib/utils";

type RegisterAsideProps = {
  className?: string;
};

/** Kolom kiri halaman daftar: brand, ringkasan kurikulum, dan cuplikan kode. */
export function RegisterAside({ className }: RegisterAsideProps) {
  const episodeCount = chapters.reduce(
    (total, chapter) => total + (chapter.episodes?.length ?? 0),
    0,
  );
  const version = curriculum.pythonVersion.split(".").slice(0, 2).join(".");

  const benefits = [
    {
      icon: "route",
      title: `${chapters.length} Bab & ${episodeCount} Episode Terstruktur`,
      description:
        "Dari variabel dasar hingga list dan dictionary, mengikuti dokumentasi resmi CPython.",
    },
    {
      icon: "code_blocks",
      title: `Sandbox Python ${version}`,
      description:
        "Jalankan kode Python langsung dari peramban tanpa instalasi.",
    },
    {
      icon: "military_tech",
      title: "Progres Tersimpan Otomatis",
      description:
        "Status bab dan misi disimpan di perangkat, jadi bisa lanjut kapan saja.",
    },
  ];

  return (
    <aside className={cn("flex flex-col gap-space-lg", className)}>
      <div className="flex flex-col gap-space-sm">
        <div className="flex flex-wrap items-center gap-space-sm">
          <span className="flex items-center gap-space-xs rounded-full bg-surface-container-high px-space-md py-1 shadow-tactile-sm">
            <Icon
              name="terminal"
              filled
              className="text-[18px] text-secondary"
            />
            <span className="text-headline-sm font-bold tracking-wide text-secondary">
              PyJourney
            </span>
          </span>
          <Badge
            tone="tertiary"
            className="bg-surface-container-highest px-space-sm py-0.5 tracking-wider"
          >
            <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-tertiary" />
            Akun Pembelajar Gratis
          </Badge>
        </div>

        <h1 className="mt-space-xs text-headline-lg font-black tracking-tight text-on-surface">
          Mulai Petualangan Kodingmu!
        </h1>
        <p className="text-body-md leading-relaxed text-on-surface-variant">
          Buat akun dalam 30 detik. Akses{" "}
          <span className="font-bold text-secondary">
            {chapters.length} bab
          </span>{" "}
          terstruktur, {episodeCount} episode, dan misi kode Python {version}{" "}
          tanpa instalasi.
        </p>
      </div>

      <div className="hidden flex-col gap-space-lg lg:flex">
        <div className="relative overflow-hidden rounded-xl bg-surface-container p-space-md shadow-tactile-md">
          <div className="flex items-center gap-space-md">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-surface-container-highest shadow-tactile-sm">
              <Icon
                name="route"
                filled
                className="text-[30px] text-secondary"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-space-xs font-mono text-label-counter font-bold">
                <span className="text-secondary">{chapters.length} BAB</span>
                <span className="text-on-surface-variant">•</span>
                <span className="text-tertiary">{episodeCount} EPISODE</span>
              </div>
              <span className="text-headline-sm font-bold text-on-surface">
                Starter Pack Pembelajar
              </span>
              <span className="text-body-sm text-on-surface-variant">
                Variabel sampai list & dictionary, plus kuis dan misi kode.
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-space-md rounded-xl bg-surface-container p-space-lg shadow-tactile-md">
          <span className="text-label-badge uppercase tracking-wider text-primary">
            Keuntungan Member PyJourney
          </span>

          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-space-sm">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-container-high">
                <Icon name="check" className="text-[14px] text-tertiary" />
              </div>
              <div className="flex flex-col">
                <span className="text-body-lg font-bold text-on-surface">
                  {benefit.title}
                </span>
                <span className="text-body-sm text-on-surface-variant">
                  {benefit.description}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-space-xs rounded-xl bg-surface-container-lowest p-space-md font-mono text-code-md shadow-[inset_0_2px_6px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between pb-space-xs text-on-surface-variant">
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              pyjourney_welcome.py
            </span>
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-surface-container-high" />
              <span className="h-2.5 w-2.5 rounded-full bg-surface-container-high" />
              <span className="h-2.5 w-2.5 rounded-full bg-surface-container-high" />
            </div>
          </div>
          <p className="text-on-surface">
            <span className="text-tertiary">def</span>{" "}
            <span className="font-bold text-secondary">gabung_petualangan</span>
            (koder):
          </p>
          <p className="pl-4 text-on-surface">
            <span className="text-primary">return</span>{" "}
            <span className="text-secondary">
              {`f"Siap berpetualang, {koder}!"`}
            </span>
          </p>
        </div>
      </div>
    </aside>
  );
}
