import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingTestimonials } from "@/lib/landing-content";

/** Social proof — v2 Lofi Pixel. */
export function TestimonialsSection() {
  return (
    <section id="cerita" className="w-full py-space-2xl">
      <Container className="flex flex-col gap-space-xl">
        <SectionHeading
          eyebrow="Contoh Cerita Pembelajar"
          eyebrowTone="primary"
          title="Mereka yang Tak Lagi Takut Menatap Baris Sintaks"
          description="Simak pengakuan koder yang berhasil lepas dari tutorial hell berkat sistem quest seru PyJourney."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
          {landingTestimonials.map((testimonial) => (
            <article
              key={testimonial.role}
              className="bg-surface-container rounded-xl border-2 border-outline-variant p-space-lg shadow-tactile-md flex flex-col justify-between gap-space-md"
            >
              <div className="flex flex-col gap-space-sm">
                <div className="flex text-tertiary">
                  <Icon name="star" filled className="w-4 h-4" />
                  <Icon name="star" filled className="w-4 h-4" />
                  <Icon name="star" filled className="w-4 h-4" />
                  <Icon name="star" filled className="w-4 h-4" />
                  <Icon name="star" filled className="w-4 h-4" />
                </div>
                <p className="text-body-md italic leading-relaxed text-on-surface">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-space-sm pt-space-xs">
                <div className="relative w-12 h-12">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.alt}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-lg border-2 border-outline-variant object-cover bg-surface-container-highest shadow-tactile-sm"
                  />
                </div>
                <div>
                  <h4 className="text-body-md font-bold text-on-surface">
                    {testimonial.role}
                  </h4>
                  <p className="text-body-sm text-on-surface-variant">
                    {testimonial.alt
                      .replace("Ilustrasi ", "")
                      .replace("di depan komputer", "")
                      .replace("dengan kacamata", "")
                      .replace("di depan monitor", "")
                      .trim()}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="text-center text-body-sm text-on-surface-variant/70">
          * Konten testimoni dan foto masih placeholder dan belum mewakili
          pengguna nyata.
        </p>
      </Container>
    </section>
  );
}
