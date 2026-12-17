import { Container } from "@/components/ui/container";
import { StatItem } from "@/components/ui/stat-item";
import { landingStats } from "@/lib/landing-content";

/** Banner metrik nyata dari kurikulum, bukan angka pemasaran — v2 Lofi Pixel. */
export function StatsBanner() {
  return (
    <section className="w-full py-space-lg">
      <Container>
        <div className="rounded-xl bg-surface-container-high p-space-lg shadow-tactile-md">
          <div className="grid grid-cols-2 gap-space-md md:gap-space-xl lg:grid-cols-4">
            {landingStats.map((stat) => (
              <StatItem
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                tone={stat.tone}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
