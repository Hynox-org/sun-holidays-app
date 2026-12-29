# Sun Holidays — Frontend Website

Static React website for **Sun Holidays Tours & Travels**. No backend, database, or server secrets are required — everything runs in the frontend and deploys directly to Vercel (or any static host).

## Where to edit content

- [`src/site-config.js`](src/site-config.js) — Business name, phones, WhatsApp number, email, address, tagline, and credits.
- [`src/data/tours.js`](src/data/tours.js) — Tour packages, itineraries, dates, visibility, and INR price per person (`pricePerPerson`).
- [`src/data/site-content.js`](src/data/site-content.js) — Travel reels (Instagram Reels or local MP4) and Google review badge settings.
- `public/media/` — **Put all your images (and any optional MP4 clips) here.** `npm run build` never overwrites or deletes `public/media/`.

## Instagram Reels

In [`src/data/site-content.js`](src/data/site-content.js), each reel card supports:

1. **Clickable cover card (recommended)** — Instant loading, works on every device, no Instagram login walls:
   ```js
   {
     id: "north",
     title: "Mountain escapes",
     description: "Highlights from our Kashmir trip.",
     instagramUrl: "https://www.instagram.com/reel/YOUR_REEL_CODE/",
     display: "card",
     poster: "/media/kashmir.webp",
     sample: false,
     visible: true,
   }
   ```
2. **Inline Instagram embed** — Lazy-loaded `<iframe>` inside the page (just set `display: "embed"`).
3. **Local MP4 video** — Put an `.mp4` in `public/media/` and set `videoUrl: "/media/your-file.mp4"`.
4. **Placeholder card** — Leave both `instagramUrl` and `videoUrl` empty.

## Run locally

Use Node.js 20.19+ (works on Windows, macOS, and Linux):

```bash
npm ci
npm run build
npm run validate
npm test
npm run dev
```

Opens at `http://127.0.0.1:3000`.

## Deploy to Vercel

1. Push to your GitHub/GitLab/Bitbucket repository.
2. Import the repository in [vercel.com](https://vercel.com).
3. Vercel reads [`vercel.json`](vercel.json) automatically (`buildCommand: npm run build`, `outputDirectory: public`) — **no environment variables needed**.

> Note: Existing `supabase/` and `server/` files are kept unused in the repo in case you decide to add a backend admin panel later.
