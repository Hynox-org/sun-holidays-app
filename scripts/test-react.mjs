import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM, VirtualConsole } from "jsdom";

const origin = "https://sun-holidays.example";
const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
const bundle = await readFile(new URL("../public/app.js", import.meta.url), "utf8");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];

async function openPage(path) {
  const vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e.message));
  vc.on("error", (...a) => errors.push(a.map(String).join(" ")));
  const dom = new JSDOM(html, {
    url: new URL(path, origin).href,
    runScripts: "outside-only",
    pretendToBeVisual: true,
    virtualConsole: vc,
  });
  const w = dom.window;
  w.matchMedia = () => ({
    matches: true,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  });
  w.HTMLElement.prototype.scrollIntoView = function () {};
  w.HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
  w.HTMLMediaElement.prototype.pause = function () {};
  w.eval(bundle);
  await wait(250);
  return dom;
}

const home = await openPage("/");
let w = home.window;
let d = w.document;
assert.ok(d.querySelector("#root").children.length > 2, "React root rendered");
assert.ok(d.querySelector("#heroBanner"), "Hero banner should render");
assert.equal(d.querySelectorAll(".hero-banner-slide").length, 5);
assert.equal(d.querySelectorAll(".hero-banner-slide video").length, 2);
const waFab = d.querySelector(".wa-fab");
assert.ok(waFab && waFab.href.includes("wa.me/918870524355"), "WhatsApp FAB link missing");
const initialBannerTitle = d.querySelector("#heroBannerTitle").textContent;
d.querySelector("#bannerNext").click();
assert.notEqual(d.querySelector("#heroBannerTitle").textContent, initialBannerTitle);
assert.match(d.querySelector("#heroHeading").textContent, /India is waiting/);
assert.equal(d.querySelectorAll(".carousel-photo").length, 7);
assert.equal(d.querySelector('a[href="/admin"]'), null, "No admin link in frontend-only mode");
assert.ok(d.querySelector("#atlasList").children.length >= 6);
assert.equal(d.querySelectorAll("#videoGrid .video-card").length, 5);
assert.equal(d.querySelectorAll("#videoGrid .reel-frame iframe").length, 5);
const offerTrigger = d.querySelector("#offerTrigger");
const offerDialog = d.querySelector("#offerDialog");
assert.ok(offerTrigger, "Floating offer button should render");
d.querySelector("#offerClose").click();
assert.equal(offerDialog.hasAttribute("open"), false);
offerTrigger.click();
assert.equal(offerDialog.hasAttribute("open"), true);
assert.equal(offerTrigger.getAttribute("aria-expanded"), "true");
d.querySelector("#offerClose").click();
assert.equal(offerTrigger.getAttribute("aria-expanded"), "false");
d.querySelector("#slideNext").click();
assert.match(d.querySelector("#heroLabel").textContent, /Himachal|Valley/);
home.window.close();

const cat = await openPage("/packages?category=domestic");
w = cat.window;
d = w.document;
assert.equal(d.querySelector("#catalogue").hidden, false);
assert.ok(d.querySelector("#catalogueGrid").children.length > 0);
d.querySelector("#packageSearch").value = "ooty";
d.querySelector("#packageSearch").dispatchEvent(new w.Event("input", { bubbles: true }));
assert.match(d.querySelector("#catalogueGrid").textContent, /Ooty/i);
cat.window.close();

const detail = await openPage("/package/ooty-2n3d");
d = detail.window.document;
assert.match(d.querySelector("#detailBody").textContent, /Ooty/);
assert.ok(
  [...d.querySelectorAll("#detailBody a")].some(
    (a) => a.href.includes("wa.me") && decodeURIComponent(a.href).includes("Ooty"),
  ),
);
detail.window.close();

assert.deepEqual(errors, [], "Frontend hydration / runtime errors");
console.log(
  "Passed frontend React hydration and interactions: navigation, carousel, atlas, reels, filters, detail view, and WhatsApp links.",
);
