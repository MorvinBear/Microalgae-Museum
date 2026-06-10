// Repeatable visual capture of the running dev server.
// Usage: node scripts/shot.mjs            (defaults to http://localhost:4321/)
//        URL=http://localhost:4321/about/ node scripts/shot.mjs
//
// Writes into ./screenshots: a hero close-up (viewport), a full-page desktop
// shot, and a full-page mobile shot — after scrolling so lazy images load.
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

const url = process.env.URL || "http://localhost:4321/";
const name = process.env.NAME || "home";
const outDir = fileURLToPath(new URL("../screenshots/", import.meta.url));

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let total = 0;
      const step = 500;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        total += step;
        if (total >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 80);
    });
  });
  // Full-page capture renders below the viewport, where loading="lazy" images
  // may never have been triggered — flip them to eager and wait (bounded; a
  // stalled image shouldn't hang the run) so photos aren't black holes.
  await page.evaluate(() => {
    document
      .querySelectorAll('img[loading="lazy"]')
      .forEach((img) => { img.loading = "eager"; });
    const pending = Array.from(document.images)
      .filter((img) => !img.complete)
      .map((img) => new Promise((r) => { img.onload = img.onerror = r; }));
    return Promise.race([
      Promise.all(pending),
      new Promise((r) => setTimeout(r, 10000)),
    ]);
  });
  await page.waitForTimeout(700);
}

const browser = await chromium.launch();

// Desktop
const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(url, { waitUntil: "networkidle" });
await desktop.screenshot({ path: `${outDir}${name}-desktop-hero.png` });
await autoScroll(desktop);
await desktop.screenshot({ path: `${outDir}${name}-desktop-full.png`, fullPage: true });

// Mobile
const mobile = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
});
await mobile.goto(url, { waitUntil: "networkidle" });
await autoScroll(mobile);
await mobile.screenshot({ path: `${outDir}${name}-mobile-full.png`, fullPage: true });

await browser.close();
console.log(`captured ${name}: hero + desktop-full + mobile-full`);
