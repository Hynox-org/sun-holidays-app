// Zero-dependency Supabase REST + Storage adapter using the server-side service_role key.
// Never import this module in client/browser code.
import { SITE_CONFIG } from "../src/site-config.js";

function encodeObjectPath(key) {
  return key.split("/").map(encodeURIComponent).join("/");
}

export function isSupabaseConfigured(env = process.env) {
  return Boolean(
    typeof env.SUPABASE_URL === "string" &&
      env.SUPABASE_URL.trim() &&
      typeof env.SUPABASE_SERVICE_ROLE_KEY === "string" &&
      env.SUPABASE_SERVICE_ROLE_KEY.trim(),
  );
}

export function getSupabaseOrigin(env = process.env) {
  if (!env?.SUPABASE_URL) return "";
  try {
    return new URL(env.SUPABASE_URL).origin;
  } catch {
    return "";
  }
}

export function createSupabaseStore(env = process.env) {
  const baseUrl = env.SUPABASE_URL.trim().replace(/\/+$/, "");
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY.trim();
  const bucket = (env.SUPABASE_STORAGE_BUCKET || SITE_CONFIG.storageBucket).trim();

  const authHeaders = (extra = {}) => ({
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    ...extra,
  });

  async function rest(path, init = {}) {
    const res = await fetch(`${baseUrl}/rest/v1/${path}`, {
      ...init,
      headers: authHeaders({
        Accept: "application/json",
        ...init.headers,
      }),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Supabase REST ${res.status}: ${text.slice(0, 200)}`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  const publicVideoUrl = (key) =>
    `${baseUrl}/storage/v1/object/public/${encodeURIComponent(bucket)}/${encodeObjectPath(key)}`;

  return {
    kind: "supabase",
    bucket,
    publicVideoUrl,

    async listTours() {
      return (
        (await rest("tour_content?select=id,content&order=updated_at.asc")) || []
      );
    },

    async upsertTour(tour) {
      await rest("tour_content?on_conflict=id", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          id: tour.id,
          content: tour,
          updated_at: new Date().toISOString(),
        }),
      });
    },

    async listSiteContent() {
      return (
        (await rest("site_content?select=id,content&order=updated_at.asc")) || []
      );
    },

    async upsertSiteContent(id, content) {
      await rest("site_content?on_conflict=id", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify({
          id,
          content,
          updated_at: new Date().toISOString(),
        }),
      });
    },

    async reserveLoginAttempt(rateBucket, windowId) {
      const attempts = await rest("rpc/reserve_admin_login_attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          p_bucket: rateBucket,
          p_window_id: windowId,
        }),
      });
      return Number(attempts);
    },

    async resetLoginAttempts(rateBucket) {
      await rest(
        `admin_login_rate?bucket=eq.${encodeURIComponent(rateBucket)}`,
        {
          method: "DELETE",
        },
      );
    },

    async createVideoUploadUrl(key) {
      const res = await fetch(
        `${baseUrl}/storage/v1/object/upload/sign/${encodeURIComponent(bucket)}/${encodeObjectPath(key)}`,
        {
          method: "POST",
          headers: authHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({}),
        },
      );
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(
          `Supabase Storage sign ${res.status}: ${text.slice(0, 200)}`,
        );
      }
      const data = await res.json();
      const rawUrl = data.url || "";
      let uploadUrl = rawUrl;
      if (rawUrl && !/^https?:\/\//i.test(rawUrl)) {
        const normalized = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`;
        uploadUrl = normalized.startsWith("/storage/v1/")
          ? `${baseUrl}${normalized}`
          : `${baseUrl}/storage/v1${normalized}`;
      }
      return {
        uploadUrl,
        token: data.token || "",
        publicUrl: publicVideoUrl(key),
        key,
      };
    },

    async verifyUploadedVideo(key, maxBytes) {
      const res = await fetch(publicVideoUrl(key), { method: "HEAD" });
      if (!res.ok) return { ok: false, reason: "Uploaded video not found." };
      const size = Number(res.headers.get("content-length") || 0);
      if (size > maxBytes) {
        return { ok: false, reason: "Video exceeds 25 MB." };
      }
      return { ok: true, size, url: publicVideoUrl(key) };
    },

    async putVideo(key, bytes, contentType = "video/mp4") {
      const res = await fetch(
        `${baseUrl}/storage/v1/object/${encodeURIComponent(bucket)}/${encodeObjectPath(key)}`,
        {
          method: "POST",
          headers: authHeaders({
            "Content-Type": contentType,
            "x-upsert": "true",
          }),
          body: bytes,
        },
      );
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(
          `Supabase Storage upload ${res.status}: ${text.slice(0, 200)}`,
        );
      }
      return { key, url: publicVideoUrl(key) };
    },

    async getVideo(key, rangeHeader = "") {
      const headers = rangeHeader ? { Range: rangeHeader } : {};
      const res = await fetch(publicVideoUrl(key), { headers });
      if (!res.ok && res.status !== 206) return null;
      return {
        body: res.body,
        status: res.status,
        size: Number(res.headers.get("content-length") || 0),
        contentType: res.headers.get("content-type") || "video/mp4",
        contentRange: res.headers.get("content-range") || "",
      };
    },
  };
}
