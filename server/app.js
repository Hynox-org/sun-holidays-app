// Core application handler (framework-agnostic Web Fetch API).
// Used by Vercel (`api/index.js`), local dev (`scripts/dev.mjs`), and tests.
import {
  forbiddenApi,
  loginPage,
  loginRequest,
  logoutRequest,
  sameSiteRequest,
  secureHeaders,
  sessionRole,
} from "./access.js";
import {
  createSupabaseStore,
  getSupabaseOrigin,
  isSupabaseConfigured,
} from "./supabase.js";

export const INITIAL_TOURS = [
  {
    id: "kashmir-4n5d",
    name: "Kashmir escape",
    type: "Leisure Holiday",
    region: "Jammu & Kashmir",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Discover Srinagar, Dal Lake and the mountain scenery of Kashmir on a flexible private getaway.",
    highlights:
      "Day 1: Arrive in Srinagar and settle in\nDay 2: Dal Lake and local sightseeing\nDay 3: Gulmarg day trip, subject to access\nDay 4: Pahalgam or a customised excursion\nDay 5: Departure",
  },
  {
    id: "manali-4n5d",
    name: "Manali mountain escape",
    type: "Leisure Holiday",
    region: "Himachal Pradesh",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Take in Himalayan landscapes, riverside views and the relaxed pace of Manali.",
    highlights:
      "Day 1: Arrival and check-in\nDay 2: Local Manali sightseeing\nDay 3: Solang Valley, subject to conditions\nDay 4: Kullu or a flexible excursion\nDay 5: Departure",
  },
  {
    id: "vagamon-4n5d",
    name: "Vagamon green getaway",
    type: "Leisure Holiday",
    region: "Kerala",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Escape to misty meadows, pine forests and the quiet hills of Kerala.",
    highlights:
      "Day 1: Arrival and hill-stay check-in\nDay 2: Vagamon meadows and pine forests\nDay 3: Local viewpoints and leisure\nDay 4: Custom Kerala excursion\nDay 5: Departure",
  },
  {
    id: "goa-4n5d",
    name: "Goa beach break",
    type: "Leisure Holiday",
    region: "Goa",
    duration: "4 nights / 5 days",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Enjoy beach sunsets, coastal culture and a flexible private holiday with friends or family.",
    highlights:
      "Day 1: Arrival and check-in\nDay 2: North Goa sightseeing\nDay 3: South Goa beaches and heritage\nDay 4: Leisure or optional activities\nDay 5: Departure",
  },
  {
    id: "ooty-2n3d",
    name: "Ooty hill retreat",
    type: "Leisure Holiday",
    region: "Tamil Nadu",
    duration: "2 nights / 3 days",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Tea gardens, Nilgiri views and leisurely hill-station sightseeing.",
    highlights:
      "Day 1: Arrive in Ooty\nDay 2: Tea gardens and local sights\nDay 3: Departure",
  },
  {
    id: "mysore-2n3d",
    name: "Mysuru heritage trip",
    type: "Leisure Holiday",
    region: "Karnataka",
    duration: "2 nights / 3 days",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Explore heritage architecture and local attractions at your own pace.",
    highlights:
      "Day 1: Arrival\nDay 2: Palace and heritage sightseeing\nDay 3: Departure",
  },
  {
    id: "kerala-3n4d",
    name: "Kerala backwater escape",
    type: "Leisure Holiday",
    region: "Kerala",
    duration: "3 nights / 4 days",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "A relaxed Kerala journey around its green landscapes and backwaters.",
    highlights:
      "Day 1: Arrival\nDay 2: Scenic Kerala excursion\nDay 3: Alappuzha backwaters, subject to confirmation\nDay 4: Departure",
  },
  {
    id: "college",
    name: "College Tours",
    type: "College Tour",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Group journeys designed for students and institutions, with travel planning tailored to your educational and leisure goals.",
    highlights:
      "Group itinerary planning\nTransport coordination\nFlexible destination choices",
  },
  {
    id: "industrial",
    name: "Industrial Visits",
    type: "Industrial Visit",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Plan an industry-oriented visit for your college group. Share your preferred sector, dates and student count.",
    highlights:
      "Institution-focused travel planning\nCustom dates and requirements\nIndustry visit arrangements subject to confirmation",
  },
  {
    id: "school",
    name: "School Trips",
    type: "School Trip",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Educational and recreational trips tailored to school groups and their requirements.",
    highlights:
      "Group travel planning\nAge-appropriate itinerary discussion\nSchool-specific coordination",
  },
  {
    id: "corporate",
    name: "Corporate Travel",
    type: "Corporate Travel",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Coordinate company travel, team outings and group itineraries around your schedule.",
    highlights:
      "Team travel arrangements\nCustom schedule\nTransport and itinerary coordination",
  },
  {
    id: "leisure",
    name: "Leisure Holidays",
    type: "Leisure Holiday",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    price: "Price on request",
    visible: true,
    description:
      "Make a personal escape, family holiday or group getaway around your interests and travel dates.",
    highlights:
      "Tailor-made itinerary\nDestination and budget preferences\nFlexible travel options",
  },
  {
    id: "ticketing",
    name: "Air, Train & Bus Ticketing",
    type: "Ticketing",
    region: "Custom / multiple",
    duration: "",
    start: "",
    end: "",
    price: "Price on request",
    visible: false,
    archived: true,
    description:
      "Discuss your transport requirements and available air, train or bus options with the Sun Holidays team.",
    highlights: "Air travel\nTrain travel\nBus travel",
  },
];

const VIDEO_SLOTS = [
  {
    id: "north",
    title: "Mountain escapes",
    description: "Replace with a real customer trip video.",
    label: "Sample destination reel",
    url: "/media/north.mp4",
    poster: "/media/kashmir.webp",
    sample: true,
    visible: true,
  },
  {
    id: "south",
    title: "South India getaways",
    description: "Replace with an approved holiday or educational tour video.",
    label: "Sample destination reel",
    url: "/media/south.mp4",
    poster: "/media/goa.webp",
    sample: true,
    visible: true,
  },
  {
    id: "campus",
    title: "Campus travel stories",
    description:
      "Reserve this space for a verified college or school testimonial.",
    label: "Coming soon",
    url: "",
    poster: "",
    sample: true,
    visible: true,
  },
];

const REVIEW_DEFAULT = {
  id: "google",
  rating: 0,
  count: 0,
  url: "",
  sample: true,
};

const TOUR_TYPES = [
  "College Tour",
  "Industrial Visit",
  "School Trip",
  "Corporate Travel",
  "Leisure Holiday",
  "Ticketing",
  "Other",
];

const TOUR_REGIONS = [
  "Custom / multiple",
  "Tamil Nadu",
  "Kerala",
  "Karnataka",
  "Jammu & Kashmir",
  "Himachal Pradesh",
  "Goa",
  "Other",
];

const MAX_VIDEO_BYTES = 25 * 1024 * 1024;
const ALLOWED_GOOGLE_HOSTS = [
  "google.com",
  "www.google.com",
  "maps.google.com",
  "maps.app.goo.gl",
  "g.co",
  "search.google.com",
  "www.google.co.in",
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".mp4": "video/mp4",
};

const jsonResponse = (obj, status = 200, isPrivate = false) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      ...(isPrivate ? { "x-robots-tag": "noindex, nofollow" } : {}),
    },
  });

function parseRowContent(raw) {
  if (raw && typeof raw === "object") return raw;
  if (typeof raw === "string") return JSON.parse(raw);
  return null;
}

function validDate(s) {
  if (!s) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

function validateTour(x) {
  if (!x || typeof x !== "object") throw Error("Invalid tour.");
  const str = (k, max) => {
    const s = typeof x[k] === "string" ? x[k].trim() : "";
    if (s.length > max) throw Error(`${k} is too long.`);
    return s;
  };
  const id = str("id", 100) || crypto.randomUUID();
  const name = str("name", 100);
  const type = str("type", 40);
  const region = str("region", 40);
  const duration = str("duration", 70);
  const start = str("start", 10);
  const end = str("end", 10);
  const legacyPrice = str("price", 70);
  const description = str("description", 800);
  const highlights = str("highlights", 800);

  if (
    !/^[a-zA-Z0-9_-]+$/.test(id) ||
    !name ||
    !description ||
    !TOUR_TYPES.includes(type) ||
    !TOUR_REGIONS.includes(region) ||
    typeof x.visible !== "boolean"
  ) {
    throw Error(
      "Enter a name, description, type, destination, and visibility.",
    );
  }
  if (!validDate(start) || !validDate(end) || (end && !start) || (start && end && end < start)) {
    throw Error("Check start and end dates.");
  }

  let pricePerPerson = null;
  let price = legacyPrice || "Price on request";
  if (Object.hasOwn(x, "pricePerPerson")) {
    const raw = x.pricePerPerson;
    if (raw === "" || raw === null) {
      price = "Price on request";
    } else {
      const v = Number(raw);
      if (!Number.isInteger(v) || v < 1 || v > 100000000) {
        throw Error("Enter a valid positive INR price, or leave blank.");
      }
      pricePerPerson = v;
      price = `₹${v.toLocaleString("en-IN")} / person`;
    }
  } else {
    const m = price.match(/^₹?\s*([0-9,]+)\s*(?:\/\s*person|per person)?$/i);
    if (m) {
      const v = Number(m[1].replaceAll(",", ""));
      if (Number.isInteger(v) && v > 0) {
        pricePerPerson = v;
        price = `₹${v.toLocaleString("en-IN")} / person`;
      }
    }
  }

  return {
    id,
    name,
    type,
    region,
    duration,
    start,
    end,
    price,
    pricePerPerson,
    description,
    highlights,
    visible: x.visible && !x.archived,
    archived: x.archived === true,
    sample: typeof x.sample === "boolean" ? x.sample : /-[0-9]n[0-9]d$/.test(id),
  };
}

function shortText(v, max) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

async function getTours(store) {
  const rows = await store.listTours();
  const map = new Map(INITIAL_TOURS.map((t) => [t.id, t]));
  for (const row of rows || []) {
    try {
      const parsed = parseRowContent(row.content);
      const t = validateTour(parsed);
      if (t.id === row.id) map.set(t.id, t);
    } catch {
      // Skip malformed row
    }
  }
  return [...map.values()];
}

async function readSiteContent(store) {
  const rows = await store.listSiteContent();
  const map = new Map();
  for (const row of rows || []) {
    try {
      map.set(row.id, parseRowContent(row.content));
    } catch {
      // Skip malformed row
    }
  }
  return {
    videos: VIDEO_SLOTS.map((s) => map.get(`video:${s.id}`) || s),
    review: map.get("review:google") || REVIEW_DEFAULT,
  };
}

function resolveStore(env, suppliedStore) {
  if (suppliedStore) return suppliedStore;
  if (env?.STORE) return env.STORE;
  if (isSupabaseConfigured(env)) return createSupabaseStore(env);
  return null;
}

function buildCsp(env) {
  const supaOrigin = getSupabaseOrigin(env);
  const extra = supaOrigin ? ` ${supaOrigin}` : "";
  return `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'${extra}; img-src 'self' data:; media-src 'self'${extra}; object-src 'none'; base-uri 'none'; form-action 'self'`;
}

export function createApp({ assets = {}, media = {}, store: defaultStore = null } = {}) {
  async function handleApi(request, env, store, path, isOwner) {
    if (!store) {
      return jsonResponse(
        {
          error:
            "Database is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.",
        },
        503,
        isOwner,
      );
    }

    if (path === "/api/tours") {
      if (request.method === "GET") {
        const admin = new URL(request.url).searchParams.get("admin") === "1";
        if (admin && !isOwner) {
          return jsonResponse(
            { error: "Sign in as owner to manage tours." },
            401,
            true,
          );
        }
        try {
          const all = await getTours(store);
          return jsonResponse(
            { tours: admin ? all : all.filter((t) => t.visible) },
            200,
            admin,
          );
        } catch {
          return jsonResponse(
            { error: "Could not load tour storage." },
            503,
            admin,
          );
        }
      }
      if (request.method !== "POST") {
        return jsonResponse({ error: "Method not allowed" }, 405, true);
      }
      if (!isOwner) {
        return jsonResponse(
          { error: "Sign in to the admin dashboard before editing." },
          401,
          true,
        );
      }
      if (
        !sameSiteRequest(request) ||
        !request.headers.get("content-type")?.includes("application/json")
      ) {
        return jsonResponse({ error: "Invalid request origin." }, 403, true);
      }
      let tour;
      try {
        const text = await request.text();
        if (text.length > 10000) {
          return jsonResponse({ error: "Tour request too large." }, 413, true);
        }
        tour = validateTour(JSON.parse(text));
      } catch (e) {
        return jsonResponse({ error: e.message || "Invalid tour." }, 400, true);
      }
      try {
        await store.upsertTour(tour);
        return jsonResponse({ tour }, 200, true);
      } catch {
        return jsonResponse({ error: "Could not save tour storage." }, 503, true);
      }
    }

    try {
      if (path === "/api/site-content" && request.method === "GET") {
        const c = await readSiteContent(store);
        const admin = new URL(request.url).searchParams.get("admin") === "1";
        if (admin) {
          if (!isOwner) {
            return jsonResponse({ error: "Owner sign-in required" }, 401, true);
          }
          return jsonResponse(c, 200, true);
        }
        return jsonResponse(
          { videos: c.videos.filter((v) => v.visible), review: c.review },
          200,
          false,
        );
      }

      if (path === "/api/video" && ["GET", "HEAD"].includes(request.method)) {
        const params = new URL(request.url).searchParams;
        const slot = params.get("slot");
        const directKey = params.get("key");
        let targetKey = "";
        if (slot) {
          const c = await readSiteContent(store);
          const v = c.videos.find((x) => x.id === slot && x.visible && x.key);
          if (!v) return jsonResponse({ error: "Video not found" }, 404);
          targetKey = v.key;
        } else if (directKey && /^trip-videos\/[a-z]+\/[a-f0-9-]+\.mp4$/i.test(directKey)) {
          targetKey = directKey;
        } else {
          return jsonResponse({ error: "Video not found" }, 404);
        }

        const obj = await store.getVideo(
          targetKey,
          request.headers.get("range") || "",
        );
        if (!obj) return jsonResponse({ error: "Video not found" }, 404);
        if (obj.invalidRange) {
          return new Response(null, {
            status: 416,
            headers: { "content-range": `bytes */${obj.total}` },
          });
        }
        const headers = {
          "content-type": obj.contentType || "video/mp4",
          "cache-control": "public, max-age=300",
          "accept-ranges": "bytes",
          "x-content-type-options": "nosniff",
          ...(obj.size ? { "content-length": String(obj.size) } : {}),
          ...(obj.contentRange ? { "content-range": obj.contentRange } : {}),
        };
        return new Response(request.method === "HEAD" ? null : obj.body, {
          status: obj.status || 200,
          headers,
        });
      }

      if (!isOwner) {
        return jsonResponse({ error: "Owner sign-in required" }, 401, true);
      }
      if (request.method !== "POST" || !sameSiteRequest(request)) {
        return jsonResponse({ error: "Invalid request" }, 403, true);
      }

      if (path === "/api/site-content") {
        if (!request.headers.get("content-type")?.includes("application/json")) {
          return jsonResponse({ error: "JSON required" }, 400, true);
        }
        const raw = await request.text();
        if (raw.length > 6000) {
          return jsonResponse({ error: "Request too large" }, 413, true);
        }
        const x = JSON.parse(raw);
        const c = await readSiteContent(store);
        if (x.kind === "video") {
          const v = c.videos.find((s) => s.id === x.id);
          if (!v) return jsonResponse({ error: "Invalid video slot" }, 400, true);
          let item;
          if (x.reset) {
            item = VIDEO_SLOTS.find((s) => s.id === x.id);
          } else {
            const title = shortText(x.title, 100);
            const description = shortText(x.description, 350);
            if (!title) {
              return jsonResponse({ error: "Enter a video title" }, 400, true);
            }
            item = { ...v, title, description, visible: x.visible === true };
          }
          await store.upsertSiteContent(`video:${item.id}`, item);
          return jsonResponse({ video: item }, 200, true);
        }
        if (x.kind === "review") {
          const rating = Number(x.rating);
          const count = Number(x.count);
          const url = shortText(x.url, 1000);
          if (x.sample === true) {
            const item = { ...REVIEW_DEFAULT };
            await store.upsertSiteContent("review:google", item);
            return jsonResponse({ review: item }, 200, true);
          }
          if (
            !Number.isFinite(rating) ||
            rating < 1 ||
            rating > 5 ||
            !Number.isInteger(count) ||
            count < 1
          ) {
            return jsonResponse(
              { error: "Enter the verified Google rating and review count." },
              400,
              true,
            );
          }
          let u;
          try {
            u = new URL(url);
          } catch {
            return jsonResponse(
              { error: "Paste the verified Google Maps review link." },
              400,
              true,
            );
          }
          if (u.protocol !== "https:" || !ALLOWED_GOOGLE_HOSTS.includes(u.hostname)) {
            return jsonResponse(
              { error: "A Google Maps or Google review link is required." },
              400,
              true,
            );
          }
          const item = { id: "google", rating, count, url: u.href, sample: false };
          await store.upsertSiteContent("review:google", item);
          return jsonResponse({ review: item }, 200, true);
        }
        return jsonResponse({ error: "Invalid content type" }, 400, true);
      }

      // Signed direct-to-Supabase upload URL (allows up to 25 MB, bypassing Vercel's 4.5 MB body limit)
      if (path === "/api/video-upload-url") {
        const id = new URL(request.url).searchParams.get("slot");
        const c = await readSiteContent(store);
        const v = c.videos.find((s) => s.id === id);
        if (!v) return jsonResponse({ error: "Invalid slot" }, 400, true);
        if (typeof store.createVideoUploadUrl !== "function") {
          return jsonResponse({ mode: "direct" }, 200, true);
        }
        const key = `trip-videos/${id}/${crypto.randomUUID()}.mp4`;
        const signed = await store.createVideoUploadUrl(key);
        if (!signed) {
          return jsonResponse({ mode: "direct" }, 200, true);
        }
        return jsonResponse({ mode: "signed", ...signed }, 200, true);
      }

      if (path === "/api/video-upload-complete") {
        if (!request.headers.get("content-type")?.includes("application/json")) {
          return jsonResponse({ error: "JSON required" }, 400, true);
        }
        const { slot, key } = JSON.parse(await request.text());
        const c = await readSiteContent(store);
        const v = c.videos.find((s) => s.id === slot);
        if (!v) return jsonResponse({ error: "Invalid slot" }, 400, true);
        const expectedPrefix = `trip-videos/${slot}/`;
        if (
          typeof key !== "string" ||
          !key.startsWith(expectedPrefix) ||
          !/^[a-zA-Z0-9/_-]+\.mp4$/.test(key)
        ) {
          return jsonResponse({ error: "Invalid video key" }, 400, true);
        }
        const check = await store.verifyUploadedVideo(key, MAX_VIDEO_BYTES);
        if (!check.ok) {
          return jsonResponse({ error: check.reason || "Upload verification failed" }, 400, true);
        }
        const item = {
          ...v,
          key,
          url: check.url || `/api/video?slot=${encodeURIComponent(slot)}`,
          sample: false,
          label: "Customer trip video",
          visible: true,
          poster: "",
        };
        await store.upsertSiteContent(`video:${slot}`, item);
        return jsonResponse({ video: item }, 200, true);
      }

      // Direct upload fallback (works for local dev, tests, or small <= 4 MB MP4 uploads)
      if (path === "/api/video-upload") {
        const id = new URL(request.url).searchParams.get("slot");
        const c = await readSiteContent(store);
        const v = c.videos.find((s) => s.id === id);
        if (!v) return jsonResponse({ error: "Invalid slot" }, 400, true);
        const length = Number(request.headers.get("content-length") || 0);
        if (length > MAX_VIDEO_BYTES) {
          return jsonResponse({ error: "Video exceeds 25 MB" }, 413, true);
        }
        if (request.headers.get("content-type") !== "video/mp4") {
          return jsonResponse({ error: "Choose an MP4 file" }, 400, true);
        }
        const bytes = new Uint8Array(await request.arrayBuffer());
        if (
          bytes.length < 12 ||
          bytes.length > MAX_VIDEO_BYTES ||
          String.fromCharCode(...bytes.slice(4, 8)) !== "ftyp"
        ) {
          return jsonResponse(
            { error: "Choose a valid MP4 up to 25 MB" },
            400,
            true,
          );
        }
        const key = `trip-videos/${id}/${crypto.randomUUID()}.mp4`;
        const stored = await store.putVideo(key, bytes, "video/mp4");
        const item = {
          ...v,
          key,
          url:
            store.kind === "supabase" && stored?.url
              ? stored.url
              : `/api/video?slot=${encodeURIComponent(id)}`,
          sample: false,
          label: "Customer trip video",
          visible: true,
          poster: "",
        };
        await store.upsertSiteContent(`video:${id}`, item);
        return jsonResponse({ video: item }, 200, true);
      }

      return jsonResponse({ error: "Not found" }, 404, true);
    } catch {
      return jsonResponse(
        { error: "Could not load or save website content. Please try again." },
        503,
        isOwner,
      );
    }
  }

  return {
    async fetch(request, env = process.env) {
      const p = new URL(request.url).pathname;
      const store = resolveStore(env, defaultStore);

      if (p === "/robots.txt") {
        return new Response(
          "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin-access\nDisallow: /admin-logout\nDisallow: /api/\n",
          {
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "public, max-age=3600",
            },
          },
        );
      }

      if (p === "/admin-access") return loginRequest(request, env, store);
      if (p === "/admin-logout") return logoutRequest(request);

      const role = await sessionRole(request, env);
      const isOwner = role === "admin";
      const adminPage = ["/admin", "/admin.html", "/admin.js"].includes(p);

      if (adminPage && !isOwner) {
        return p === "/admin.js" ? forbiddenApi() : loginPage(false, 401);
      }

      if (p.startsWith("/api/")) {
        return handleApi(request, env, store, p, isOwner);
      }

      if (!["GET", "HEAD"].includes(request.method)) {
        return new Response("Method not allowed", { status: 405 });
      }

      if (Object.hasOwn(media, p)) {
        const data = Uint8Array.from(atob(media[p]), (c) => c.charCodeAt(0));
        const ext = p.slice(p.lastIndexOf("."));
        const headers = {
          "content-type": MIME[ext] || "application/octet-stream",
          "cache-control": "public, max-age=86400",
          "x-content-type-options": "nosniff",
          "accept-ranges": "bytes",
        };
        const range = request.headers.get("range");
        if (range) {
          const m = /^bytes=([0-9]+)-([0-9]*)$/.exec(range);
          if (m) {
            const a = Number(m[1]);
            const b = m[2] ? Math.min(data.length - 1, Number(m[2])) : data.length - 1;
            if (a >= data.length || b < a) {
              return new Response(null, {
                status: 416,
                headers: { "content-range": `bytes */${data.length}` },
              });
            }
            return new Response(
              request.method === "HEAD" ? null : data.slice(a, b + 1),
              {
                status: 206,
                headers: {
                  ...headers,
                  "content-range": `bytes ${a}-${b}/${data.length}`,
                  "content-length": String(b - a + 1),
                },
              },
            );
          }
        }
        return new Response(request.method === "HEAD" ? null : data, {
          headers: { ...headers, "content-length": String(data.length) },
        });
      }

      const publicPage =
        p === "/" ||
        ["/about", "/packages", "/services", "/blogs", "/diary", "/contact"].includes(p) ||
        (p.startsWith("/package/") && /^[A-Za-z0-9_-]+$/.test(p.slice(9)));

      const assetPath = publicPage
        ? "/index.html"
        : p === "/admin"
          ? "/admin.html"
          : p;

      if (
        !Object.hasOwn(assets, assetPath) ||
        (assetPath === "/admin.html" && !isOwner)
      ) {
        return new Response("Not found", { status: 404 });
      }

      const isAdminAsset = assetPath === "/admin.html" || assetPath === "/admin.js";
      const body =
        assetPath === "/index.html" && !isOwner
          ? assets[assetPath].replace('<a href="/admin">Tour admin</a>', "")
          : assets[assetPath];

      const ext = assetPath.slice(assetPath.lastIndexOf("."));
      const headers = {
        "content-type": MIME[ext] || "text/plain; charset=utf-8",
        "cache-control": isAdminAsset ? "private, no-store" : "no-store",
        "x-content-type-options": "nosniff",
        "referrer-policy": isAdminAsset ? "same-origin" : "strict-origin-when-cross-origin",
        "content-security-policy": buildCsp(env),
        ...(isAdminAsset ? { "x-robots-tag": "noindex, nofollow" } : {}),
      };

      return new Response(request.method === "HEAD" ? null : body, { headers });
    },
  };
}

export { secureHeaders };
