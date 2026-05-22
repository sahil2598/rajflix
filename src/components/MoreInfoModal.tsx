"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { HeroMeta } from "@/config/content";

type Props = {
  hero: HeroMeta;
  onClose: () => void;
};

export default function MoreInfoModal({ hero, onClose }: Props) {
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div className="relative w-full max-w-2xl rounded-md overflow-hidden bg-[#181818] shadow-2xl">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#181818] text-white hover:bg-neutral-700 transition cursor-pointer"
          aria-label="Close"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
          </svg>
        </button>

        {/* Video preview */}
        <div className="relative aspect-video w-full bg-black">
          <video
            src={hero.src}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
          {/* Title over video */}
          <div className="absolute bottom-0 left-0 px-6 pb-4">
            <h2 className="text-3xl font-bold text-white drop-shadow-lg tracking-tight">
              {hero.title}
            </h2>
          </div>
        </div>

        {/* Info section */}
        <div className="px-6 pb-8 pt-4">
          {/* Action buttons row */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <button
                onClick={() => { onClose(); router.push(`/watch/${hero.id}`); }}
                className="flex items-center gap-2 rounded bg-white px-5 py-2 font-semibold text-black hover:bg-neutral-200 transition cursor-pointer text-sm"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Play
              </button>
              <button
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-neutral-500 text-white hover:border-white transition cursor-pointer"
                aria-label="Add to list"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M19 13H13v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                </svg>
              </button>
              <button
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-neutral-500 text-white hover:border-white transition cursor-pointer"
                aria-label="Rate"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="flex gap-6">
            {/* Left: metadata + description */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
                {hero.year && (
                  <span className="text-neutral-400">{hero.year}</span>
                )}
                {hero.duration && (
                  <span className="text-neutral-400">{hero.duration}</span>
                )}
                <span className="border border-neutral-500 px-1 text-xs text-neutral-400">
                  HD
                </span>
                {hero.rating && (
                  <span className="border border-neutral-500 px-1 text-xs text-neutral-400">
                    {hero.rating}
                  </span>
                )}
                {hero.maturityTags && hero.maturityTags.length > 0 && (
                  <span className="text-xs text-neutral-500">
                    {hero.maturityTags.join(", ")}
                  </span>
                )}
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {hero.description}
              </p>
            </div>

            {/* Right: cast / genres / moods */}
            <div className="w-44 shrink-0 text-sm space-y-2">
              {hero.cast && hero.cast.length > 0 && (
                <p className="text-neutral-500">
                  <span className="text-neutral-400">Cast: </span>
                  {hero.cast.slice(0, 3).join(", ")}
                  {hero.cast.length > 3 && (
                    <span className="italic text-neutral-500">, more</span>
                  )}
                </p>
              )}
              {hero.genres && hero.genres.length > 0 && (
                <p className="text-neutral-500">
                  <span className="text-neutral-400">Genres: </span>
                  {hero.genres.join(", ")}
                </p>
              )}
              {hero.moods && hero.moods.length > 0 && (
                <p className="text-neutral-500">
                  <span className="text-neutral-400">This show is: </span>
                  {hero.moods.join(", ")}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
