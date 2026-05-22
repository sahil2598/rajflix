"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { content } from "@/config/content";
import type { VideoItem, VideoRow } from "@/config/content";
import VideoPlayer from "@/components/VideoPlayer";

export default function WatchPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  let video: VideoItem | undefined;
  let row: VideoRow | undefined;

  if (content.hero.id === id) {
    video = { id: content.hero.id, title: content.hero.title, src: content.hero.src, thumbnail: "" };
  } else {
    for (const r of content.rows) {
      const found = r.items.find((item) => item.id === id);
      if (found) {
        video = found;
        row = r;
        break;
      }
    }
  }

  if (!video) {
    return (
      <div className="flex h-screen items-center justify-center bg-black text-white">
        <p>
          Video not found.{" "}
          <Link href="/browse" className="underline hover:text-neutral-300">
            Go back
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="h-screen bg-black">
      <VideoPlayer
        video={video}
        onBack={() => router.back()}
        episodes={row?.items}
        onEpisodeSelect={(item) => router.push(`/watch/${item.id}`)}
      />
    </div>
  );
}
