import { build } from "esbuild";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { generateThemeCss, theme } from "../src/theme.js";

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

const fontLinks = [
  '<link rel="preconnect" href="https://fonts.googleapis.com">',
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
  `<link rel="stylesheet" href="${theme.fontsUrl}">`,
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,500;1,600&display=swap">',
  '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400..500,0..1,0&display=block">',
  '<link rel="stylesheet" href="/theme.css">',
].join("");

const html = tmpl
  .replace(
    /<meta name="theme-color" content="[^"]*">/,
    `<meta name="theme-color" content="${theme.metaColor}">`,
  )
  .replace(
    '<link rel="stylesheet" href="/style.css">',
    `<link rel="stylesheet" href="/style.css">${fontLinks}`,
  )
  .replace("<!--REACT_ROOT-->", pages.renderPublic());

await writeFile(path.join(publicOut, "index.html"), html, "utf8");
await copyFile(path.join(base, "ui", "style.css"), path.join(publicOut, "style.css"));
await writeFile(path.join(publicOut, "theme.css"), generateThemeCss(theme), "utf8");

console.log(
  `Built frontend bundle with "${theme.name}" theme (public/app.js, public/index.html, public/style.css, public/theme.css)`,
);
