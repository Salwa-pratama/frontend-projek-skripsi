import { Icon } from "@/components/ui/icon";
import type { UserProfile } from "./types";

type ProfileHeroCardProps = {
  profile?: UserProfile;
  onEditProfile?: () => void;
  onSettings?: () => void;
};

const defaultProfile: UserProfile = {
  name: "Budi_Dev",
  handle: "@budidev_py",
  role: "Junior Pythoneer",
  bio: "Sedang menaklukkan Python dasar menuju Data Science & AI. 🐍 while(!success) { code(); debug(); } Never stop debugging!",
  level: 12,
  vipBadge: "CYBER VIP",
  joinedDate: "Bergabung Jan 2024",
  location: "Bandung, Indonesia 🇮🇩",
  followingCount: 42,
  followersCount: 128,
  verified: true,
};

/**
 * Kartu Identitas Profil Pengguna dengan Avatar Ber-Aura Holografis,
 * Level Badge, Bio Interaktif, dan Aksi Sunting Profil.
 */
export function ProfileHeroCard({
  profile = defaultProfile,
  onEditProfile,
  onSettings,
}: ProfileHeroCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-surface-container-high/80 bg-surface-container p-6 shadow-tactile sm:p-8">
      {/* Ambient Backdrop Glows */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-container/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-tertiary/10 blur-2xl" />

      <div className="relative z-10 flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:text-left lg:gap-8">
        {/* Avatar Besar dengan Cyber Aura & Scanline */}
        <div className="relative shrink-0">
          <div className="group relative flex h-28 w-28 items-center justify-center rounded-3xl border border-surface-container-high bg-surface-container-high p-1.5 shadow-tactile-md sm:h-32 sm:w-32">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-tr from-surface-container-lowest to-surface-container-highest">
              <Icon
                name="smart_toy"
                className="select-none text-[64px] text-tertiary sm:text-[76px]"
              />

              {/* Holographic Scanline Overlay */}
              <div className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-b from-transparent via-tertiary/10 to-transparent" />
            </div>

            {/* Equipped Avatar Accessory Tag */}
            <div className="absolute -right-2 -top-3 flex items-center gap-1 rounded-full border border-[#504000] bg-secondary px-2.5 py-0.5 font-sans text-[11px] font-black text-on-secondary shadow-tactile-xs">
              <Icon name="psychology" className="text-[14px]" />
              <span>{profile.vipBadge}</span>
            </div>
          </div>

          {/* Level Pill Badge */}
          <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-surface-container-high bg-surface-container-lowest px-3 py-1 shadow-tactile-xs">
            <span className="h-2 w-2 animate-ping rounded-full bg-tertiary" />
            <span className="font-mono text-xs font-bold text-tertiary">
              LVL {profile.level}
            </span>
          </div>
        </div>

        {/* Identitas & Bio */}
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <h1 className="font-sans text-headline-lg font-black tracking-tight text-on-surface">
                  {profile.name}
                </h1>
                {profile.verified && (
                  <Icon
                    name="verified"
                    filled
                    className="text-[22px] text-tertiary"
                  />
                )}
              </div>
              <p className="font-mono text-code-md font-medium text-tertiary">
                {profile.handle} •{" "}
                <span className="font-sans text-body-sm text-on-surface-variant">
                  {profile.role}
                </span>
              </p>
            </div>

            {/* Tombol Aksi Edit & Pengaturan */}
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={onEditProfile}
                className="flex items-center gap-1.5 rounded-xl border border-surface-container-high bg-surface-container-high px-4 py-2 font-sans text-label-badge font-bold uppercase tracking-wider text-on-surface shadow-tactile-xs transition-all hover:bg-surface-bright active:translate-y-0.5"
              >
                <Icon name="edit_note" className="text-[18px]" />
                <span>Edit Profil</span>
              </button>

              <button
                type="button"
                onClick={onSettings}
                aria-label="Pengaturan Akun"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-surface-container-high bg-surface-container-high text-on-surface-variant shadow-tactile-xs transition-all hover:bg-surface-bright hover:text-on-surface active:translate-y-0.5"
              >
                <Icon name="settings" className="text-[20px]" />
              </button>
            </div>
          </div>

          <p className="max-w-2xl font-sans text-body-md text-on-surface-variant">
            Sedang menaklukkan Python dasar menuju Data Science &amp; AI. 🐍{" "}
            <span className="rounded bg-surface-container-lowest px-1.5 py-0.5 font-mono text-xs text-tertiary">
              while(!success) &#123; code(); debug(); &#125;
            </span>{" "}
            Never stop debugging!
          </p>

          {/* Social Metas & Origins */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-sans text-body-sm text-on-surface-variant md:justify-start">
            <span className="flex items-center gap-1 text-on-surface">
              <Icon
                name="calendar_month"
                className="text-[16px] text-secondary"
              />
              <span>{profile.joinedDate}</span>
            </span>

            <span className="flex items-center gap-1 text-on-surface">
              <Icon name="pin_drop" className="text-[16px] text-error" />
              <span>{profile.location}</span>
            </span>

            <span className="font-mono text-xs text-on-surface">
              <strong className="font-bold text-primary">
                {profile.followingCount}
              </strong>{" "}
              Mengikuti •{" "}
              <strong className="font-bold text-primary">
                {profile.followersCount}
              </strong>{" "}
              Pengikut
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
