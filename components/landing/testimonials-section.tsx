import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { landingTestimonials } from "@/lib/landing-content";

/** Social proof. Konten masih contoh sampai ada testimoni asli. */
export function TestimonialsSection() {
  return (
    <section id="cerita" className="w-full py-space-2xl">
      <Container className="flex flex-col gap-space-xl">
        <SectionHeading
          eyebrow="Contoh Cerita Pembelajar"
          eyebrowTone="primary"
          title="Mereka yang Tak Lagi Takut Menatap Baris Sintaks"
          description="Narasi di bawah menggambarkan pengalaman yang ingin kami hadirkan. Testimoni dan foto akan diganti dengan cerita asli setelah kelas pilot."
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
          {landingTestimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.role} {...testimonial} />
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
