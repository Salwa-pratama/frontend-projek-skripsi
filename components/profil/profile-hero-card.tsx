import { Icon } from "@/components/ui/icon";
import type { UIProfile } from "@/modules/gamification/features/profile/types/profile.types";

type ProfileHeroCardProps = {
  profile?: UIProfile | null;
  onEditProfile?: () => void;
  onSettings?: () => void;
};

/**
 * Kartu Identitas Profil Pengguna dengan Avatar Ber-Aura Holografis,
 * Level Badge, Bio Interaktif, dan Aksi Sunting Profil.
 * Data datang dari backend via useProfile hook.
 * Desain sesuai referensi lofi pixel v2.
 */
export function ProfileHeroCard({
  profile,
  onEditProfile,
  onSettings,
}: ProfileHeroCardProps) {
  // Fallback ke mock data hanya untuk fields yang tidak ada di backend
  const displayName = profile?.name ?? "Budi_Dev";
  const displayNpm = profile?.npm ?? "87654321";
  const displayLevel = profile?.level ?? 1;
  const displayAvatar = profile?.avatar;
  const avatarIsUrl = Boolean(
    displayAvatar && /^(https?:\/\/|data:image\/|\/)/.test(displayAvatar),
  );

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
              {avatarIsUrl ? (
                <img
                  src={displayAvatar}
                  alt={displayName}
                  className="h-full w-full object-cover rounded-2xl"
                />
              ) : displayAvatar ? (
                <span className="font-sans text-[40px] font-black text-tertiary sm:text-[48px]">
                  {displayAvatar}
                </span>
              ) : (
                <Icon
                  name="smart_toy"
                  className="select-none text-[64px] text-tertiary sm:text-[76px]"
                />
              )}

              {/* Holographic Scanline Overlay */}
              <div className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-b from-transparent via-tertiary/10 to-transparent" />
            </div>

            {/* Level Pill Badge */}
            <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-surface-container-high bg-surface-container-lowest px-3 py-1 shadow-tactile-xs">
              <span className="h-2 w-2 animate-ping rounded-full bg-tertiary" />
              <span className="font-mono text-xs font-bold text-tertiary">
                LVL {displayLevel}
              </span>
            </div>
          </div>
        </div>

        {/* Identitas & Bio */}
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <h1 className="font-sans text-headline-lg font-black tracking-tight text-on-surface">
                  {displayName}
                </h1>
              </div>
              <p className="font-mono text-code-md font-medium text-tertiary">
                {displayNpm} •{" "}
                <span className="font-sans text-body-sm text-on-surface-variant">
                  Mahasiswa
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

          {/* XP & Coins Display */}
          {profile && (
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-sans text-body-sm text-on-surface-variant md:justify-start">
              <span className="flex items-center gap-1.5 rounded-full bg-secondary/20 px-3 py-1 font-bold text-secondary">
                <Icon name="bolt" className="text-[16px]" />
                <span>{profile.xp.toLocaleString("id-ID")} XP</span>
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-tertiary/20 px-3 py-1 font-bold text-tertiary">
                <Icon name="diamond" className="text-[16px]" />
                <span>{profile.coins.toLocaleString("id-ID")} Koin</span>
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1 font-bold text-primary">
                <Icon
                  name="local_fire_department"
                  filled
                  className="text-[16px]"
                />
                <span>{profile.streak} Hari Streak</span>
              </span>
            </div>
          )}

          {/* Social Metas & Origins */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-sans text-body-sm text-on-surface-variant md:justify-start">
            <span className="flex items-center gap-1 text-on-surface">
              <Icon name="badge" className="text-[16px] text-secondary" />
              <span>NPM: {displayNpm}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
