import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { formatTourPrice, TOURS } from "../src/data/tours.js";
import { getInstagramEmbedUrl, GOOGLE_REVIEW, REELS } from "../src/data/site-content.js";
import { SITE_CONFIG, whatsappUrl } from "../src/site-config.js";

// Tour data checks
assert.ok(TOURS.length >= 12, "Expected starter tours");
const visible = TOURS.filter((t) => t.visible && !t.archived);
assert.ok(visible.length >= 12);
assert.ok(!visible.some((t) => t.id === "ticketing"), "Archived tour must stay hidden");
assert.equal(formatTourPrice(4999), "₹4,999 / person");
assert.equal(formatTourPrice(null), "Price on request");
assert.equal(formatTourPrice(-10), "Price on request");

// Reels & Instagram URL parser checks
assert.equal(REELS.length, 5);
assert.equal(
  getInstagramEmbedUrl("https://www.instagram.com/reel/C12345abc_de/?utm_source=ig_web"),
  "https://www.instagram.com/reel/C12345abc_de/embed/",
);
assert.equal(
  getInstagramEmbedUrl("https://instagram.com/reels/XYZ987/"),
  "https://www.instagram.com/reel/XYZ987/embed/",
);
assert.equal(
  getInstagramEmbedUrl("https://www.instagram.com/p/POST123/"),
  "https://www.instagram.com/p/POST123/embed/",
);
assert.equal(getInstagramEmbedUrl("https://example.com/reel/FAKE/"), "");
assert.equal(getInstagramEmbedUrl(""), "");
assert.equal(typeof GOOGLE_REVIEW.sample, "boolean");

// Centralized config & WhatsApp helper checks
assert.ok(SITE_CONFIG.whatsappNumber.length >= 10);
const wa = new URL(whatsappUrl("Hello Ooty"));
assert.equal(wa.hostname, "wa.me");
assert.equal(wa.pathname, `/${SITE_CONFIG.whatsappNumber}`);
assert.equal(wa.searchParams.get("text"), "Hello Ooty");

// Built static HTML checks
const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
assert.match(html, /India is waiting/);
assert.match(html, /ABOUT SUN HOLIDAYS/);
assert.match(html, /V\. Pudur, Thoothukudi/);
assert.match(html, /https:\/\/wa\.me\/918870524355/);
assert.match(html, /Designed &amp; developed by/);
assert.doesNotMatch(html, /Private preview/i);
assert.doesNotMatch(html, /noindex/i);
assert.doesNotMatch(html, /href="\/admin"/);
assert.match(html, /href="\/theme\.css"/);
assert.match(html, /family=Outfit/);
assert.match(html, /family=Material\+Symbols\+Rounded/);
assert.match(html, /material-symbols-rounded/);

const themeCss = await readFile(new URL("../public/theme.css", import.meta.url), "utf8");
assert.match(themeCss, /Horizon Breeze/);
assert.match(themeCss, /--theme-page:\s*#ECEFF1/i);
assert.match(themeCss, /--theme-primary:\s*#1E81A6/i);

console.log("Passed frontend data, pricing, Instagram Reel parser, WhatsApp config, theme, and static HTML checks.");
