import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));

const [vercelRaw, indexHtml, robots] = await Promise.all([
  readFile(resolve(projectRoot, "vercel.json"), "utf8"),
  readFile(resolve(projectRoot, "public/index.html"), "utf8"),
  readFile(resolve(projectRoot, "public/robots.txt"), "utf8"),
]);

const vercel = JSON.parse(vercelRaw);
assert.equal(vercel.outputDirectory, "public");
assert.match(indexHtml, /India is waiting/);
assert.doesNotMatch(indexHtml, /noindex/i);
assert.doesNotMatch(indexHtml, /Private preview/i);
assert.doesNotMatch(indexHtml, /href="\/admin"/);
assert.match(robots, /Allow: \//);

for (const file of [
  "public/app.js",
  "public/style.css",
  "public/theme.css",
  "public/media/sun-holidays-logo.png",
  "public/media/kashmir.webp",
]) {
  await access(resolve(projectRoot, file));
}

const themeCss = await readFile(resolve(projectRoot, "public/theme.css"), "utf8");
assert.match(indexHtml, /href="\/theme\.css"/);
assert.match(themeCss, /--theme-primary:/);
assert.match(themeCss, /--theme-font-heading:/);

console.log("Validated static frontend output in public/, theme.css, and vercel.json");
