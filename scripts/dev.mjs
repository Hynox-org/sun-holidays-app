// Static SPA local development server serving `public/`.
import { createReadStream, existsSync, statSync } from "node:fs";
import http from "node:http";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(projectRoot, "public");

const args = process.argv.slice(2);
const option = (name) => {
  const eq = args.find((a) => a.startsWith(`${name}=`));
  if (eq) return eq.slice(name.length + 1);
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const port = Number(option("--port") || process.env.PORT || 3000);
const host = option("--host") || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".ico": "image/x-icon",
};

function isSpaRoute(pathname) {
  return (
    pathname === "/" ||
    ["/about", "/packages", "/services", "/blogs", "/diary", "/contact"].includes(
      pathname.replace(/\/$/, ""),
    ) ||
    pathname.startsWith("/package/")
  );
}

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent(
      new URL(req.url || "/", `http://${host}:${port}`).pathname,
    );
    const safeRel = path.normalize(urlPath).replace(/^(\.\.(\/|\\|$))+/, "");
    let filePath = path.join(publicDir, safeRel === path.sep ? "index.html" : safeRel);

    if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
      if (isSpaRoute(urlPath)) {
        filePath = path.join(publicDir, "index.html");
      } else {
        res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
        return res.end("Not found");
      }
    }

    const stats = statSync(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || "application/octet-stream";

    const range = req.headers.range;
    if (range && ext === ".mp4") {
      const m = /^bytes=([0-9]+)-([0-9]*)$/.exec(range);
      if (m) {
        const start = Number(m[1]);
        const end = m[2] ? Math.min(stats.size - 1, Number(m[2])) : stats.size - 1;
        if (start >= stats.size || end < start) {
          res.writeHead(416, { "content-range": `bytes */${stats.size}` });
          return res.end();
        }
        res.writeHead(206, {
          "content-type": contentType,
          "content-range": `bytes ${start}-${end}/${stats.size}`,
          "content-length": end - start + 1,
          "accept-ranges": "bytes",
        });
        if (req.method === "HEAD") return res.end();
        return createReadStream(filePath, { start, end }).pipe(res);
      }
    }

    res.writeHead(200, {
      "content-type": contentType,
      "content-length": stats.size,
      "accept-ranges": ext === ".mp4" ? "bytes" : "none",
      "cache-control": "no-store",
    });
    if (req.method === "HEAD") return res.end();
    createReadStream(filePath).pipe(res);
  })
  .listen(port, host, () => {
    console.log(`Sun Holidays (frontend-only) running at http://${host}:${port}`);
    console.log("Static files served from: public/ (put images in public/media/)");
  });
