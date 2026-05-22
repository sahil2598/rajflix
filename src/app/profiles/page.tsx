"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Profile,
  loadProfiles,
  upsertProfile,
  deleteProfile,
  createBlankProfile,
  setActiveProfileId,
} from "@/lib/profiles";
import ProfileEditorModal from "@/components/ProfileEditorModal";

export default function ProfilesPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [managing, setManaging] = useState(false);
  const [editing, setEditing] = useState<Profile | null>(null);

  useEffect(() => {
    setProfiles(loadProfiles());
  }, []);

  function select(p: Profile) {
    if (managing) {
      setEditing(p);
      return;
    }
    setActiveProfileId(p.id);
    router.push("/browse");
  }

  function handleSave(p: Profile) {
    const list = upsertProfile(p);
    setProfiles(list);
    setEditing(null);
  }

  function handleDelete(id: string) {
    const list = deleteProfile(id);
    setProfiles(list);
    setEditing(null);
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-16">
      <h1 className="mb-10 text-4xl font-medium text-white sm:text-5xl">
        Who&apos;s watching?
      </h1>

      <div className="flex flex-wrap items-start justify-center gap-5">
        {profiles.map((p) => (
          <div key={p.id} className="group flex flex-col items-center gap-3">
            <button
              onClick={() => select(p)}
              className="relative h-32 w-32 overflow-hidden rounded transition sm:h-36 sm:w-36 cursor-pointer"
              aria-label={p.name}
            >
              <img
                src={p.avatar}
                alt={p.name}
                className="h-full w-full object-cover"
              />
              {/* Hover border overlay */}
              <div className="absolute inset-0 rounded ring-2 ring-transparent transition group-hover:ring-white" />
              {/* Manage mode: pencil overlay */}
              {managing && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 7.125L18 8.625"
                    />
                  </svg>
                </div>
              )}
            </button>
            <span className="text-sm text-neutral-400 group-hover:text-white transition">
              {p.name}
            </span>
          </div>
        ))}

        {/* Add profile — only visible in manage mode */}
        {managing && (
          <div className="group flex flex-col items-center gap-3">
            <button
              onClick={() => setEditing(createBlankProfile())}
              className="flex h-32 w-32 items-center justify-center rounded border-2 border-dashed border-neutral-600 text-5xl text-neutral-500 transition hover:border-white hover:text-white sm:h-36 sm:w-36"
              aria-label="Add profile"
            >
              +
            </button>
            <span className="text-sm text-neutral-400 group-hover:text-white transition">
              Add Profile
            </span>
          </div>
        )}
      </div>

      <div className="mt-10">
        {managing ? (
          <button
            onClick={() => setManaging(false)}
            className="border border-white px-8 py-2 text-sm font-medium text-white tracking-widest uppercase hover:bg-white hover:text-black transition"
          >
            Done
          </button>
        ) : (
          <button
            onClick={() => setManaging(true)}
            className="border border-neutral-500 px-8 py-2 text-sm font-medium text-neutral-400 tracking-widest uppercase hover:border-white hover:text-white transition"
          >
            Manage Profiles
          </button>
        )}
      </div>

      {editing && (
        <ProfileEditorModal
          profile={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
          onDelete={
            profiles.some((p) => p.id === editing.id) && profiles.length > 1
              ? handleDelete
              : undefined
          }
        />
      )}
    </div>
  );
}
