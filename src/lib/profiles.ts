export type Profile = {
  id: string;
  name: string;
  avatar: string; // data URL or path
};

const PROFILES_KEY = "lazy-lecun.profiles";
const ACTIVE_KEY = "lazy-lecun.activeProfileId";

const DEFAULT_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#e50914"/><text x="50" y="58" font-size="42" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-weight="bold">L</text></svg>`,
  );

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

export function loadProfiles(): Profile[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PROFILES_KEY);
    if (!raw) {
      const seed: Profile[] = [
        { id: uid(), name: "Me", avatar: DEFAULT_AVATAR },
      ];
      window.localStorage.setItem(PROFILES_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as Profile[];
  } catch {
    return [];
  }
}

export function saveProfiles(profiles: Profile[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

export function upsertProfile(profile: Profile) {
  const list = loadProfiles();
  const idx = list.findIndex((p) => p.id === profile.id);
  if (idx === -1) list.push(profile);
  else list[idx] = profile;
  saveProfiles(list);
  return list;
}

export function deleteProfile(id: string) {
  const list = loadProfiles().filter((p) => p.id !== id);
  saveProfiles(list);
  return list;
}

export function createBlankProfile(): Profile {
  return { id: uid(), name: "New Profile", avatar: DEFAULT_AVATAR };
}

export function setActiveProfileId(id: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(ACTIVE_KEY, id);
}

export function getActiveProfileId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(ACTIVE_KEY);
}

export function getActiveProfile(): Profile | null {
  const id = getActiveProfileId();
  if (!id) return null;
  return loadProfiles().find((p) => p.id === id) ?? null;
}

export function clearActiveProfile() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACTIVE_KEY);
}
