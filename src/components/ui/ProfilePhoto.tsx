import { profile, about } from "@/data/content";

/** Round photo with a neon border. Without a photo path, shows the initials. */
export function ProfilePhoto({ className = "h-48 w-48 text-5xl" }: { className?: string }) {
  const frame = `${className} rounded-full border border-[#44FE54]/60 shadow-[0_0_30px_rgba(68,254,84,0.2)] overflow-hidden shrink-0`;
  if (profile.photo) {
    return (
      <img
        src={profile.photo}
        alt={about.photoAlt}
        width={192}
        height={192}
        loading="lazy"
        className={`${frame} object-cover`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={about.photoAlt}
      className={`${frame} flex items-center justify-center bg-black font-mono font-bold text-[#44FE54] `}
    >
      {profile.initials}
    </div>
  );
}
