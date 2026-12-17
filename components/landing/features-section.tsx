import { Container } from "@/components/ui/container";
import { FeatureCard } from "@/components/ui/feature-card";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  landingFeatures,
  landingStats,
  type FeatureVisual,
} from "@/lib/landing-content";

function PathVisual() {
  return (
    <div className="flex items-center justify-around rounded-xl bg-surface-container-low p-space-md">
      <div className="flex flex-col items-center gap-1">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary font-bold text-on-secondary shadow-rim-secondary">
          <Icon name="check" className="text-[24px]" />
        </div>
        <span className="whitespace-nowrap font-mono text-body-sm font-bold text-secondary">
          Variabel
        </span>
      </div>
      <div className="mx-2 h-1 flex-1 rounded-full bg-secondary" />
      <div className="relative flex flex-col items-center gap-1">
        <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-lg bg-primary font-bold text-on-primary shadow-rim-primary-lg ring-4 ring-primary/25">
          <Icon name="play_arrow" className="text-[26px]" />
        </div>
        <span className="whitespace-nowrap font-mono text-body-sm font-bold text-primary">
          Percabangan
        </span>
      </div>
      <div className="mx-2 h-1 flex-1 rounded-full bg-surface-container-highest" />
      <div className="flex flex-col items-center gap-1">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container-highest text-outline shadow-tactile">
          <Icon name="lock" className="text-[20px]" />
        </div>
        <span className="whitespace-nowrap font-mono text-body-sm text-outline">
          Perulangan
        </span>
      </div>
    </div>
  );
}

function SandboxVisual() {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-surface-container-lowest p-space-sm font-mono text-code-md">
      <div className="font-bold text-tertiary">
        &gt;&gt;&gt; python3 tools/ast_runner.py
      </div>
      <div className="text-secondary">
        &gt;&gt;&gt; {`{"code": "print('halo')"}`}
      </div>
      <div className="font-bold text-primary">
        [AST OK] node wajib ditemukan
      </div>
    </div>
  );
}

function ProgressRow({
  icon,
  title,
  status,
  tone,
}: {
  icon: string;
  title: string;
  status: string;
  tone: "secondary" | "primary" | "muted";
}) {
  const toneClass =
    tone === "secondary"
      ? "text-secondary"
      : tone === "primary"
        ? "text-primary"
        : "text-outline";

  return (
    <div className="flex items-center justify-between gap-space-sm px-2 py-1 text-body-sm">
      <span className="flex items-center gap-2 font-bold text-on-surface">
        <Icon name={icon} className={`text-[18px] ${toneClass}`} filled />
        {title}
      </span>
      <span className={toneClass}>{status}</span>
    </div>
  );
}

function ProgressVisual() {
  return (
    <div className="space-y-1.5 rounded-xl bg-surface-container-low p-space-sm">
      <ProgressRow
        icon="check_circle"
        title="Variabel & Tipe Data"
        status="Selesai"
        tone="secondary"
      />
      <ProgressRow
        icon="play_circle"
        title="Percabangan"
        status="Sedang belajar"
        tone="primary"
      />
      <ProgressRow
        icon="lock"
        title="Perulangan"
        status="Terkunci"
        tone="muted"
      />
    </div>
  );
}

function QuizVisual() {
  const items = [
    {
      icon: "quiz",
      label: "15 Kuis",
      value: "3 per bab",
      tone: "text-primary",
    },
    {
      icon: "terminal",
      label: `${landingStats[2].value} Misi`,
      value: "Starter + hint",
      tone: "text-secondary",
    },
    {
      icon: "verified",
      label: "Validasi AST",
      value: "Cek struktur",
      tone: "text-tertiary",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-space-sm">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center gap-1 rounded-xl bg-surface-container-low p-space-sm text-center shadow-tactile-sm"
        >
          <Icon name={item.icon} className={`text-[22px] ${item.tone}`} />
          <span className="text-body-sm font-bold text-on-surface">
            {item.label}
          </span>
          <span className={`font-mono text-[11px] ${item.tone}`}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function FeaturePreview({ visual }: { visual: FeatureVisual }) {
  if (visual === "path") return <PathVisual />;
  if (visual === "sandbox") return <SandboxVisual />;
  if (visual === "progress") return <ProgressVisual />;
  return <QuizVisual />;
}

/** Bento grid fitur unggulan — v2 Lofi Pixel. */
export function FeaturesSection() {
  return (
    <section id="fitur" className="w-full py-space-2xl">
      <Container className="flex flex-col gap-space-xl">
        <SectionHeading
          eyebrow="Fitur Inti PyJourney"
          eyebrowTone="tertiary"
          title="Kenapa Belajar Python di PyJourney Bikin Ketagihan?"
          description="Kami menggabungkan microlearning ala Duolingo dengan eksekusi kode Python dan validasi AST yang nyata, supaya belajar tidak berhenti di menonton tutorial."
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-12">
          {landingFeatures.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              tone={feature.tone}
              title={feature.title}
              description={feature.description}
              className={feature.span}
            >
              <FeaturePreview visual={feature.visual} />
            </FeatureCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
