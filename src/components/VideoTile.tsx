"use client";

import Link from "next/link";
import type { VideoItem } from "@/config/content";

const FALLBACK = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 225">
    <rect width="400" height="225" fill="#1c1c1c"/>
    <rect x="150" y="70" width="100" height="75" rx="6" fill="none" stroke="#444" stroke-width="3"/>
    <polygon points="185,95 185,125 215,110" fill="#444"/>
    <text x="200" y="175" font-size="13" text-anchor="middle" fill="#555" font-family="Arial,sans-serif">No preview</text>
  </svg>`
)}`;

type Props = {
  item: VideoItem;
};

export default function VideoTile({ item }: Props) {
  return (
    <Link
      href={`/watch/${item.id}`}
      className="group relative w-44 shrink-0 snap-start overflow-hidden rounded-sm sm:w-52 lg:w-60"
    >
      <img
        src={item.thumbnail}
        alt={item.title}
        className="aspect-video w-full object-cover transition duration-200 group-hover:scale-105 group-hover:brightness-75"
        style={{ objectPosition: item.objectPosition ?? "center" }}
        onError={(e) => {
          const img = e.currentTarget;
          if (img.src !== FALLBACK) img.src = FALLBACK;
        }}
      />
    </Link>
  );
}
