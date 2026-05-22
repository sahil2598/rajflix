"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import VideoRow from "@/components/VideoRow";
import { content } from "@/config/content";
import { Profile, getActiveProfile } from "@/lib/profiles";

export default function BrowsePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const p = getActiveProfile();
    if (!p) {
      router.replace("/profiles");
      return;
    }
    setProfile(p);
    setReady(true);
  }, [router]);

  if (!ready || !profile) return null;

  return (
    <div className="flex flex-1 flex-col">
      <Navbar profile={profile} />

      <HeroBanner hero={content.hero} />

      <main className="bg-black pb-16 -mt-24 relative z-10">
        {content.rows.map((row) => (
          <VideoRow key={row.title} row={row} />
        ))}
      </main>
    </div>
  );
}
