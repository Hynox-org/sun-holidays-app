import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { cp, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(projectRoot, "public");
const publicMediaDir = path.join(publicDir, "media");
const starterMediaDir = path.join(projectRoot, "ui", "media");

// Only seed `public/media/` if it does not exist yet — never overwrite or delete
// images that you place in `public/media/`.
await mkdir(publicDir, { recursive: true });
if (!existsSync(publicMediaDir) && existsSync(starterMediaDir)) {
  await cp(starterMediaDir, publicMediaDir, { recursive: true });
  console.log("Seeded starter media into public/media/");
}

execFileSync(process.execPath, [path.join(projectRoot, "scripts", "build-react.mjs")], {
  cwd: projectRoot,
  stdio: "inherit",
});

await writeFile(
  path.join(publicDir, "robots.txt"),
  "User-agent: *\nAllow: /\n",
  "utf8",
);

console.log(`Static frontend build complete in ${publicDir}`);
