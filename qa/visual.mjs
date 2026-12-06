import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.QA_URL || "http://localhost:3000";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), "qa", "shots");
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
});
const page = await context.newPage();
await page.goto(BASE, { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const targets = [
  [".bento", "desktop-bento.png"],
  [".modules-track", "desktop-modules-track.png"],
  [".module-panel:nth-child(2)", "desktop-module-crm.png"],
  [".mobile-grid", "desktop-mobile-grid.png"],
  [".integration-panel", "desktop-marketplace-panel.png"],
];

for (const [selector, file] of targets) {
  const el = page.locator(selector).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await el.screenshot({ path: path.join(OUT, file) });
}

await browser.close();
console.log("done");
