import Image from "next/image";
import { Icon } from "@/components/ui/icon";

type MentorSpeechCardProps = {
  mentorName?: string;
  message?: string;
  imageSrc?: string;
};

/**
 * Kartu Maskot 3D & Balon Ucapan Mentor Py.
 * Menyampaikan pengantar materi dan panduan santai kepada pembelajar.
 */
export function MentorSpeechCard({
  mentorName = "Pesan Mentor Py",
  message = "Mari kita pelajari cara mencetak teks pertamamu menggunakan fungsi print(). Coba edit dan jalankan kode di editor bawah!",
  imageSrc = "/assets/images/mascot-py.png",
}: MentorSpeechCardProps) {
  return (
    <div className="group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-xl border border-surface-container-high bg-surface-container p-3 shadow-tactile sm:flex-row lg:flex-col">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

      {/* Mascot 3D Illustration Container */}
      <div className="relative flex h-28 w-36 shrink-0 items-center justify-center sm:h-32 sm:w-44">
        <Image
          src={imageSrc}
          alt="Maskot Ular Python Mentor PyJourney"
          width={220}
          height={160}
          className="h-full w-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105"
          priority
        />
      </div>

      {/* Speech Bubble Card */}
      <div className="relative mt-2 w-full rounded-xl border border-surface-container-high bg-surface-container-high p-2.5 text-on-surface shadow-tactile-sm sm:mt-0 lg:mt-2">
        {/* Panah Balon Ucapan (Desktop Top Pointer) */}
        <div className="absolute -top-2 left-1/2 hidden h-0 w-0 -translate-x-1/2 border-x-8 border-b-8 border-x-transparent border-b-surface-container-high lg:block" />

        <div className="mb-0.5 flex items-center gap-space-xs text-secondary">
          <Icon name="campaign" className="text-[16px]" />
          <span className="font-sans text-[11px] font-bold uppercase tracking-wider">
            {mentorName}
          </span>
        </div>

        <p className="font-sans text-body-sm leading-snug text-on-surface">
          &ldquo;Hai Koder! {message}&rdquo;
        </p>
      </div>
    </div>
  );
}
