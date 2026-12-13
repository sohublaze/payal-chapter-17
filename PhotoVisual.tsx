import { useState } from "react";
import type { Photo, PhotoTone } from "../content/content";

const TONES: Record<PhotoTone, string> = {
  cherry: "from-[#f4dfe2] via-[#f9eef0] to-[#eadfeb]",
  gold: "from-[#f3e8d4] via-[#faf5e9] to-[#eee5ee]",
  lavender: "from-[#e7dff5] via-[#f4f0f9] to-[#f7ecef]",
  rose: "from-[#f7e1e6] via-[#fbf3f1] to-[#f0e8f3]",
  ink: "from-[#e6e2e9] via-[#f2eef1] to-[#efe7dd]",
};

type PhotoVisualProps = {
  photo: Photo;
  index: number;
  className?: string;
  eager?: boolean;
  /** Small, quiet version for thumbnails: only the frame number shows. */
  compact?: boolean;
};

/**
 * Renders the photograph. If the file is missing (or not added yet), it shows a
 * clearly labelled placeholder that names the file to drop into
 * public/images/scrapbook/.
 */
export default function PhotoVisual({
  photo,
  index,
  className = "",
  eager = false,
  compact = false,
}: PhotoVisualProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const showPlaceholder = failed || !loaded;
  const number = String(index + 1).padStart(2, "0");

  return (
    <div className={`relative overflow-hidden bg-lavender ${className}`}>
      <div
        aria-hidden
        className={`absolute inset-0 transition-opacity duration-500 ${
          showPlaceholder ? "opacity-100" : "opacity-0"
        }`}
      >
        {compact ? (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${TONES[photo.tone]}`}
          >
            <span className="font-display text-xs font-light text-ink/45">{number}</span>
          </div>
        ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br px-4 py-6 text-center ${TONES[photo.tone]}`}
        >
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 text-ink/10"
            aria-hidden
          >
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>

          <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 sm:h-16 sm:w-16">
            <span className="font-display text-2xl font-light text-ink/60">{number}</span>
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-cherry" />
          </span>

          <p className="text-[8px] font-medium uppercase tracking-[0.28em] text-ink/40">
            photo slot
          </p>
          <p className="font-hand text-lg leading-none text-ink/60 sm:text-xl">
            payal-{number}.jpg
          </p>
          <p className="max-w-[18ch] text-[8px] uppercase leading-relaxed tracking-[0.18em] text-ink/40">
            add your photograph here
          </p>
        </div>
        )}
      </div>

      {!failed ? (
        <img
          src={photo.src}
          alt={photo.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ${
            loaded ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
          }`}
        />
      ) : null}
    </div>
  );
}
