import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { chapters, curriculum } from "@/lib/curriculum";
import { cn } from "@/lib/utils";

type RegisterAsideProps = {
  className?: string;
};

/** Kolom kiri halaman daftar: brand, ringkasan kurikulum, dan cuplikan kode — v2 Lofi Pixel. */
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
          <div className="flex items-center gap-space-xs rounded-lg bg-surface-container-high px-space-md py-1 shadow-tactile-sm">
            <Icon
              name="terminal"
              filled
              className="text-[18px] text-secondary"
            />
            <span className="text-headline-sm font-bold tracking-wide text-secondary">
              PyJourney
            </span>
          </div>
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
          Buat akun gratis dan mulai belajar Python dari dokumentasi resmi
          CPython hari ini.
        </p>
      </div>

      <div className="hidden flex-col gap-space-lg lg:flex">
        {/* Value Proposition / Perks Checklist */}
        <div className="bg-surface-container border-2 border-outline-variant p-space-lg flex flex-col gap-space-md shadow-tactile-md">
          <span className="text-label-badge uppercase tracking-wider text-primary font-bold">
            Keuntungan Member PyJourney
          </span>
          {benefits.map((benefit) => (
            <div key={benefit.title} className="flex items-start gap-space-sm">
              <div className="w-6 h-6 bg-surface-container-lowest border border-tertiary flex items-center justify-center shrink-0 mt-0.5">
                <Icon
                  name="check"
                  className="text-tertiary text-sm font-black"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-headline-sm text-on-surface text-sm">
                  {benefit.title}
                </span>
                <span className="text-body-sm text-on-surface-variant">
                  {benefit.description}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Terminal Snippet Card */}
        <div className="bg-surface-container-lowest border-2 border-outline-variant p-space-md shadow-tactile flex flex-col gap-space-xs font-mono text-code-md">
          <div className="flex items-center justify-between pb-space-xs text-on-surface-variant border-b border-outline-variant">
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              pyjourney_welcome.py
            </span>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
              <div className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
              <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            </div>
          </div>
          <p className="pt-1">
            <span className="text-primary">def</span>{" "}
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
