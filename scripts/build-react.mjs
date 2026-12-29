import { build } from "esbuild";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const base = path.resolve(import.meta.dirname, "..");
const buildOut = path.join(base, "build-ui");
const publicOut = path.join(base, "public");

await mkdir(buildOut, { recursive: true });
await mkdir(publicOut, { recursive: true });

const common = {
  bundle: true,
  jsx: "automatic",
  logLevel: "warning",
  define: { "process.env.NODE_ENV": '"production"' },
  absWorkingDir: base,
};

await build({
  ...common,
  entryPoints: { app: "src/main.jsx" },
  outdir: publicOut,
  platform: "browser",
  format: "iife",
  minify: true,
  target: ["es2020"],
});

await build({
  ...common,
  entryPoints: ["src/render.jsx"],
  outfile: path.join(buildOut, "prerender.mjs"),
  platform: "node",
  format: "esm",
  packages: "external",
});

const pages = await import(pathToFileURL(path.join(buildOut, "prerender.mjs")).href);
const tmpl = await readFile(path.join(base, "ui", "index.html"), "utf8");
if (!tmpl.includes("<!--REACT_ROOT-->")) {
  throw new Error("Missing React root marker in ui/index.html");
}
await writeFile(
  path.join(publicOut, "index.html"),
  tmpl.replace("<!--REACT_ROOT-->", pages.renderPublic()),
  "utf8",
);
await copyFile(path.join(base, "ui", "style.css"), path.join(publicOut, "style.css"));

console.log("Built frontend bundle (public/app.js, public/index.html, public/style.css)");
