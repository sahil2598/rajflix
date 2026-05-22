"use client";

import { useEffect, useState } from "react";
import type { Profile } from "@/lib/profiles";
import { generateProfileAvatar } from "@/lib/profiles";

type Props = {
  profile: Profile;
  onSave: (p: Profile) => void;
  onCancel: () => void;
  onDelete?: (id: string) => void;
};

export default function ProfileEditorModal({
  profile,
  onSave,
  onCancel,
  onDelete,
}: Props) {
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [customPhoto, setCustomPhoto] = useState(!profile.avatar.startsWith("data:image/svg+xml"));

  useEffect(() => {
    setName(profile.name);
    setAvatar(profile.avatar);
    setCustomPhoto(!profile.avatar.startsWith("data:image/svg+xml"));
  }, [profile]);

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newName = e.target.value;
    setName(newName);
    if (!customPhoto) {
      setAvatar(generateProfileAvatar(newName || "?"));
    }
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(String(reader.result));
      setCustomPhoto(true);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="w-full max-w-md rounded-lg bg-neutral-900 p-6 shadow-2xl">
        <h2 className="mb-6 text-2xl font-bold">Edit Profile</h2>

        <div className="mb-6 flex items-center gap-4">
          <img
            src={avatar}
            alt="avatar"
            className="h-20 w-20 rounded object-cover"
          />
          <label className="cursor-pointer rounded bg-neutral-800 px-3 py-2 text-sm hover:bg-neutral-700">
            Change Photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFile}
            />
          </label>
        </div>

        <label className="mb-1 block text-sm text-neutral-400">Name</label>
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          className="mb-6 w-full rounded bg-neutral-800 px-3 py-2 outline-none focus:ring-2 focus:ring-netflix"
          placeholder="Profile name"
        />

        <div className="flex items-center justify-between gap-3">
          {onDelete && (
            <button
              onClick={() => onDelete(profile.id)}
              className="rounded px-3 py-2 text-sm text-red-400 hover:bg-red-500/10"
            >
              Delete
            </button>
          )}
          <div className="ml-auto flex gap-2">
            <button
              onClick={onCancel}
              className="rounded border border-neutral-700 px-4 py-2 hover:bg-neutral-800"
            >
              Cancel
            </button>
            <button
              onClick={() =>
                onSave({ ...profile, name: name.trim() || "Unnamed", avatar })
              }
              className="rounded bg-netflix px-4 py-2 font-semibold text-white hover:opacity-90"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
