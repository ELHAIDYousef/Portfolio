import { Clapperboard } from "lucide-react";
import { isValidYouTubeId, youtubeEmbedUrl } from "@/lib/youtube";
import { isValidDriveId, driveEmbedUrl } from "@/lib/drive";
import { videosSection, type VideoSource } from "@/data/content";

interface VideoEmbedProps {
  /** Empty or invalid id shows a "coming soon" placeholder. */
  video: VideoSource;
  title: string;
}

/** Embed URL if the id is valid for its provider, otherwise null. */
function embedUrl({ provider, id }: VideoSource): string | null {
  if (provider === "youtube") return isValidYouTubeId(id) ? youtubeEmbedUrl(id) : null;
  if (provider === "drive") return isValidDriveId(id) ? driveEmbedUrl(id) : null;
  return null;
}

export function VideoEmbed({ video, title }: VideoEmbedProps) {
  const src = embedUrl(video);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#44FE54]/30 bg-black shadow-[0_0_30px_rgba(68,254,84,0.08)]">
      {src ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <div
          role="img"
          aria-label={`${title}: ${videosSection.comingSoon}`}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[linear-gradient(to_right,#44FE5410_1px,transparent_1px),linear-gradient(to_bottom,#44FE5410_1px,transparent_1px)] bg-[size:24px_24px] text-center"
        >
          <Clapperboard className="h-10 w-10 text-[#44FE54]/70" />
          <p className="font-mono text-sm text-[#44FE54]">&gt; {videosSection.comingSoon}</p>
          <p className="px-4 text-xs text-zinc-400">{title}</p>
        </div>
      )}
    </div>
  );
}
