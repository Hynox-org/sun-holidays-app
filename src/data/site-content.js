// Frontend travel reels & Google review configuration.
// Keep images in `public/media/` (referenced as `/media/<filename>`).
//
// Each reel item supports:
//   1. Instagram Reel cover card (RECOMMENDED — fast, zero login walls, full theme control):
//      { instagramUrl: "https://www.instagram.com/reel/CODE/", display: "card", poster: "/media/kashmir.webp", ... }
//   2. Inline Instagram Reel embed (lazy-loaded iframe):
//      { instagramUrl: "https://www.instagram.com/reel/CODE/", display: "embed", ... }
//   3. Local MP4 file placed in `public/media/`:
//      { videoUrl: "/media/north.mp4", poster: "/media/kashmir.webp", ... }
//   4. Placeholder card (leave both `instagramUrl` and `videoUrl` empty).

export const REELS = [
  {
    id: "reel-1",
    title: "Travel reel 01",
    description: "Watch the journey on Instagram.",
    label: "Instagram Reel",
    instagramUrl: "https://www.instagram.com/reel/DdEQrFRit03/",
    display: "embed",
    videoUrl: "",
    poster: "/media/kashmir.webp",
    sample: false,
    visible: true,
  },
  {
    id: "reel-2",
    title: "Travel reel 02",
    description: "Watch the journey on Instagram.",
    label: "Instagram Reel",
    instagramUrl: "https://www.instagram.com/reel/DVld3W0E293/",
    display: "embed",
    videoUrl: "",
    poster: "/media/manali.webp",
    sample: false,
    visible: true,
  },
  {
    id: "reel-3",
    title: "Travel reel 03",
    description: "Watch the journey on Instagram.",
    label: "Instagram Reel",
    instagramUrl: "https://www.instagram.com/reel/DQy483eEuy0/",
    display: "embed",
    videoUrl: "",
    poster: "/media/kerala.webp",
    sample: false,
    visible: true,
  },
  {
    id: "reel-4",
    title: "Travel reel 04",
    description: "Watch the journey on Instagram.",
    label: "Instagram Reel",
    instagramUrl: "https://www.instagram.com/reel/DPTpL8fjLKM/",
    display: "embed",
    videoUrl: "",
    poster: "/media/goa.webp",
    sample: false,
    visible: true,
  },
  {
    id: "reel-5",
    title: "Travel reel 05",
    description: "Watch the journey on Instagram.",
    label: "Instagram Reel",
    instagramUrl: "https://www.instagram.com/reel/DO3NJl3E9Rm/",
    display: "embed",
    videoUrl: "",
    poster: "/media/ooty.webp",
    sample: false,
    visible: true,
  },
];

// Set `sample: false` and fill in your verified Google rating, review count,
// and Google Maps link to display the live review badge on the homepage & diary.
export const GOOGLE_REVIEW = {
  rating: 0,
  count: 0,
  url: "",
  sample: true,
};

// Full-bleed landing hero banner slides (supports both images and muted looping MP4 videos).
// Put your files in `public/media/` and reference them as `/media/<filename>`.
export const HERO_SLIDES = [
  {
    id: "kashmir",
    type: "image",
    src: "/media/kashmir.webp",
    alt: "Dal Lake and snow-capped mountains in Kashmir",
    accent: "extraordinary",
    title: "journeys across India",
    subtitle:
      "Curated holidays, college tours and personalised group experiences with Sun Holidays.",
  },
  {
    id: "north-film",
    type: "video",
    src: "/media/north.mp4",
    poster: "/media/manali.webp",
    alt: "North India mountain travel film",
    accent: "unforgettable",
    title: "mountain escapes",
    subtitle:
      "Snowy valleys, scenic drives and relaxed stays across Kashmir and Himachal Pradesh.",
  },
  {
    id: "kerala",
    type: "image",
    src: "/media/kerala.webp",
    alt: "Alappuzha backwaters in Kerala",
    accent: "peaceful",
    title: "backwater getaways",
    subtitle:
      "Houseboats, misty hills and lush landscapes crafted around your travel dates.",
  },
  {
    id: "south-film",
    type: "video",
    src: "/media/south.mp4",
    poster: "/media/goa.webp",
    alt: "South India coastal and hill travel film",
    accent: "memorable",
    title: "coastal & campus trips",
    subtitle:
      "From Goa beach breaks to industrial visits and college tours planned end to end.",
  },
  {
    id: "ooty",
    type: "image",
    src: "/media/ooty.webp",
    alt: "Nilgiri tea gardens in Ooty",
    accent: "tailor-made",
    title: "travel together",
    subtitle:
      "Thoughtful itineraries for families, friends, colleges and corporate groups.",
  },
];

// Converts a normal Instagram Reel/Post URL into an embeddable URL.
export function getInstagramEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  try {
    const u = new URL(rawUrl);
    if (!/(^|\.)instagram\.com$/i.test(u.hostname)) return "";
    const match = u.pathname.match(/^\/(reel|reels|p)\/([A-Za-z0-9_-]+)/);
    if (!match) return "";
    const type = match[1] === "p" ? "p" : "reel";
    return `https://www.instagram.com/${type}/${match[2]}/embed/`;
  } catch {
    return "";
  }
}
