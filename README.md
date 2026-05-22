# Netflix — Personalized Netflix Clone

Next.js 16 + Tailwind v4 skeleton. Profiles are stored in `localStorage`; videos are static files.

## Run

```bash
npm run dev
```

Open http://localhost:3000 — it redirects to `/profiles`.

## Add videos

1. Drop `.mp4` files into `public/videos/`. The skeleton expects `hero.mp4` and `sample1.mp4`…`sample6.mp4`.
2. To add more or rename, edit `src/config/content.ts`.

## Customize profiles

On the **Who's watching?** screen, click **edit** under any profile (or **Add Profile**) to set a name and upload a photo. Data is saved to `localStorage` under the keys `lazy-lecun.profiles` and `lazy-lecun.activeProfileId`.

## Structure

- `src/app/profiles/page.tsx` — profile selector
- `src/app/browse/page.tsx` — landing page (hero + rows)
- `src/components/HeroBanner.tsx` — autoplay banner
- `src/components/VideoRow.tsx`, `VideoTile.tsx` — horizontal scroller + click-to-play modal
- `src/lib/profiles.ts` — localStorage CRUD
- `src/config/content.ts` — hero + rows config
