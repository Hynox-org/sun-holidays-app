// Local persistent JSON + file store used automatically by `npm run dev`
// when SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are not yet configured.
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

export function createLocalStore({
  dataDir,
  persist = true,
  publicBaseUrl = "",
} = {}) {
  const dbPath = dataDir ? path.join(dataDir, "local-db.json") : null;
  const uploadDir = dataDir ? path.join(dataDir, "uploads") : null;

  let loaded = false;
  let state = {
    tours: {},
    siteContent: {},
    rates: {},
  };
  const memoryFiles = new Map();

  async function ensureLoaded() {
    if (loaded) return;
    loaded = true;
    if (!persist || !dbPath) return;
    try {
      const raw = await readFile(dbPath, "utf8");
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state = {
          tours: parsed.tours || {},
          siteContent: parsed.siteContent || {},
          rates: parsed.rates || {},
        };
      }
    } catch {
      // Fresh local store
    }
  }

  async function save() {
    if (!persist || !dbPath) return;
    await mkdir(path.dirname(dbPath), { recursive: true });
    await writeFile(dbPath, JSON.stringify(state, null, 2), "utf8");
  }

  const filePath = (key) => {
    const safe = key.replace(/[^a-zA-Z0-9._/-]/g, "_");
    return path.join(uploadDir, safe);
  };

  return {
    kind: "local",
    bucket: "local",
    publicVideoUrl: (key) => `${publicBaseUrl}/api/video?key=${encodeURIComponent(key)}`,

    async listTours() {
      await ensureLoaded();
      return Object.entries(state.tours)
        .sort((a, b) => String(a[1].updated_at).localeCompare(String(b[1].updated_at)))
        .map(([id, row]) => ({ id, content: row.content }));
    },

    async upsertTour(tour) {
      await ensureLoaded();
      state.tours[tour.id] = {
        content: tour,
        updated_at: new Date().toISOString(),
      };
      await save();
    },

    async listSiteContent() {
      await ensureLoaded();
      return Object.entries(state.siteContent)
        .sort((a, b) => String(a[1].updated_at).localeCompare(String(b[1].updated_at)))
        .map(([id, row]) => ({ id, content: row.content }));
    },

    async upsertSiteContent(id, content) {
      await ensureLoaded();
      state.siteContent[id] = {
        content,
        updated_at: new Date().toISOString(),
      };
      await save();
    },

    async reserveLoginAttempt(rateBucket, windowId) {
      await ensureLoaded();
      const prev = state.rates[rateBucket];
      const attempts = prev && prev.window_id === windowId ? prev.attempts + 1 : 1;
      state.rates[rateBucket] = { window_id: windowId, attempts };
      await save();
      return attempts;
    },

    async resetLoginAttempts(rateBucket) {
      await ensureLoaded();
      delete state.rates[rateBucket];
      await save();
    },

    async createVideoUploadUrl() {
      // Local store uses direct POST /api/video-upload instead of signed URLs.
      return null;
    },

    async verifyUploadedVideo(key, maxBytes) {
      if (persist && uploadDir) {
        try {
          const s = await stat(filePath(key));
          if (s.size > maxBytes) return { ok: false, reason: "Video exceeds 25 MB." };
          return { ok: true, size: s.size };
        } catch {
          return { ok: false, reason: "Uploaded video not found." };
        }
      }
      const bytes = memoryFiles.get(key);
      if (!bytes) return { ok: false, reason: "Uploaded video not found." };
      if (bytes.byteLength > maxBytes) return { ok: false, reason: "Video exceeds 25 MB." };
      return { ok: true, size: bytes.byteLength };
    },

    async putVideo(key, bytes) {
      const buf = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
      if (persist && uploadDir) {
        const target = filePath(key);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFile(target, buf);
      } else {
        memoryFiles.set(key, buf);
      }
      return { key, url: "" };
    },

    async getVideo(key, rangeHeader = "") {
      let data = null;
      if (persist && uploadDir) {
        try {
          data = new Uint8Array(await readFile(filePath(key)));
        } catch {
          return null;
        }
      } else {
        data = memoryFiles.get(key) || null;
      }
      if (!data) return null;
      if (rangeHeader) {
        const match = /^bytes=([0-9]+)-([0-9]*)$/.exec(rangeHeader);
        if (match) {
          const start = Number(match[1]);
          const end = match[2]
            ? Math.min(data.length - 1, Number(match[2]))
            : data.length - 1;
          if (start >= data.length || end < start) {
            return { invalidRange: true, total: data.length };
          }
          return {
            body: data.slice(start, end + 1),
            status: 206,
            size: end - start + 1,
            contentType: "video/mp4",
            contentRange: `bytes ${start}-${end}/${data.length}`,
          };
        }
      }
      return {
        body: data,
        status: 200,
        size: data.length,
        contentType: "video/mp4",
        contentRange: "",
      };
    },
  };
}
