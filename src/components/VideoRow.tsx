"use client";

import { useRef } from "react";
import type { VideoRow as VideoRowT } from "@/config/content";
import VideoTile from "./VideoTile";

type Props = {
  row: VideoRowT;
};

export default function VideoRow({ row }: Props) {
  const large = row.size === "large";
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollBy(dir: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  }

  return (
    <section id={row.title} className="relative my-6 group/row">
      <h2 className="mb-2 px-6 sm:px-12 text-xl font-semibold text-white sm:text-2xl hover:text-neutral-300 transition-colors cursor-default">
        {row.title}
      </h2>

      <div className="relative px-12">
        {/* Left arrow — sits over the left padding, never over tiles */}
        <button
          onClick={() => scrollBy(-1)}
          className="absolute left-0 top-0 bottom-0 z-10 w-12 flex items-center justify-center bg-black/50 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-black/70 cursor-pointer"
          aria-label="Scroll left"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>

        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-1 overflow-x-auto scroll-smooth"
        >
          {row.items.map((item) => (
            <VideoTile key={item.id} item={item} />
          ))}
        </div>

        {/* Right arrow — sits over the right padding, never over tiles */}
        <button
          onClick={() => scrollBy(1)}
          className="absolute right-0 top-0 bottom-0 z-10 w-12 flex items-center justify-center bg-black/50 opacity-0 group-hover/row:opacity-100 transition-opacity hover:bg-black/70 cursor-pointer"
          aria-label="Scroll right"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-white">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>
    </section>
  );
}
