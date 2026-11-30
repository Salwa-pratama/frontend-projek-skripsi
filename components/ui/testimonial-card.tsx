import Image from "next/image";
import { Icon } from "@/components/ui/icon";
import type { Testimonial } from "@/lib/landing-content";

/** Kartu testimoni dengan foto lokal dan label profil contoh. */
export function TestimonialCard({ quote, role, avatar, alt }: Testimonial) {
  return (
    <article className="flex flex-col justify-between gap-space-md rounded-2xl bg-surface-container p-space-lg shadow-tactile-md">
      <div className="flex flex-col gap-space-sm">
        <Icon
          name="format_quote"
          filled
          className="text-[24px] text-secondary"
        />
        <p className="text-body-md italic leading-relaxed text-on-surface">
          &ldquo;{quote}&rdquo;
        </p>
      </div>
      <div className="flex items-center gap-space-sm pt-space-xs">
        <Image
          src={avatar}
          alt={alt}
          width={48}
          height={48}
          className="h-12 w-12 rounded-xl bg-surface-container-highest object-cover shadow-tactile-sm"
        />
        <div>
          <h4 className="text-body-md font-bold text-on-surface">{role}</h4>
          <p className="text-body-sm text-on-surface-variant">Profil contoh</p>
        </div>
      </div>
    </article>
  );
}
