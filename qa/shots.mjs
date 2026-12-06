import { chromium } from "playwright-core";
import fs from "node:fs";

fs.mkdirSync("qa/shots", { recursive: true });

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

await page.addInitScript(() => sessionStorage.setItem("codesk:intro", "1"));
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForFunction(() => !document.documentElement.classList.contains("is-loading"), { timeout: 15000 });
await page.waitForTimeout(1200);

const shoot = async (name, fn) => {
  if (fn) await fn();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `qa/shots/${name}.png` });
};

const scrollTo = (sel) =>
  page.evaluate((s) => {
    const el = document.querySelector(s);
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 60);
  }, sel);

await shoot("theme-hero");

await scrollTo("#modules");
await shoot("theme-modules", () =>
  page.evaluate(() => {
    const v = document.querySelector(".modules-viewport");
    v.scrollLeft = v.scrollWidth;
  }),
);

await scrollTo("#launch");
await shoot("theme-launch");

await scrollTo("#industries");
await shoot("theme-industries");

await page.evaluate(() => {
  document.querySelectorAll(".ind-trigger")[1].click();
});
await shoot("theme-industries-open");

await scrollTo("#pricing");
await shoot("theme-pricing");

await scrollTo("#faq");
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await shoot("theme-footer");

// Demo modal
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
await page.locator('button[data-demo="demo"]').first().click();
await page.waitForTimeout(700);
await shoot("theme-modal");
await page.keyboard.press("Escape");

// Mobile spot check
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.addInitScript(() => sessionStorage.setItem("codesk:intro", "1"));
await mobile.goto("http://localhost:3000", { waitUntil: "networkidle" });
await mobile.waitForFunction(() => !document.documentElement.classList.contains("is-loading"), { timeout: 15000 });
await mobile.waitForTimeout(1000);
await mobile.screenshot({ path: "qa/shots/theme-mobile-hero.png" });
await mobile.evaluate(() => {
  const el = document.getElementById("modules");
  window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
});
await mobile.waitForTimeout(900);
await mobile.screenshot({ path: "qa/shots/theme-mobile-modules.png" });
await mobile.close();

// OG image
const og = await page.request.get("http://localhost:3000/opengraph-image");
fs.writeFileSync("qa/shots/og.png", await og.body());

console.log(JSON.stringify({ errors }, null, 1));
await browser.close();
