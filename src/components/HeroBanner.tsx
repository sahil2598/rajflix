"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { HeroMeta } from "@/config/content";
import MoreInfoModal from "./MoreInfoModal";

type Props = {
  hero: HeroMeta;
};

export default function HeroBanner({ hero }: Props) {
  const router = useRouter();
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
      <section className="relative h-[80vh] w-full overflow-hidden">
        <video
          src={hero.src}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-y-0 left-0 flex w-full max-w-2xl flex-col justify-end p-6 sm:p-12">
          <h1 className="mb-3 text-4xl font-bold drop-shadow-lg sm:text-6xl">
            {hero.title}
          </h1>
          <p className="mb-6 max-w-xl text-sm text-neutral-200 drop-shadow sm:text-base">
            {hero.description}
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => router.push(`/watch/${hero.id}`)}
              className="flex items-center gap-2 rounded bg-white px-5 py-2 font-semibold text-black hover:bg-neutral-200 cursor-pointer"
            >
              ▶ Play
            </button>
            <button
              onClick={() => setShowInfo(true)}
              className="flex items-center gap-2 rounded bg-neutral-700/80 px-5 py-2 font-semibold text-white hover:bg-neutral-600/80 cursor-pointer"
            >
              ⓘ More Info
            </button>
          </div>
        </div>
      </section>

      {showInfo && (
        <MoreInfoModal hero={hero} onClose={() => setShowInfo(false)} />
      )}
    </>
  );
}
