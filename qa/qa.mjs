import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.QA_URL || "http://localhost:3000";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const OUT = path.join(process.cwd(), "qa", "shots");
fs.mkdirSync(OUT, { recursive: true });

const SECTIONS = ["top", "why", "platform", "modules", "launch", "mobile", "customers", "roi", "pricing", "faq", "demo"];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1366, height: 768 },
  { name: "tablet", width: 834, height: 1112 },
  { name: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const report = { base: BASE, pages: [], errors: [] };

for (const vp of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => consoleErrors.push(`pageerror: ${err.message}`));

  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);

  const metrics = await page.evaluate(() => {
    const de = document.documentElement;
    const wide = [];
    document.querySelectorAll("body *").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > window.innerWidth + 2 || r.left < -2)) {
        const cs = getComputedStyle(el);
        if (cs.position === "fixed" || cs.visibility === "hidden" || cs.opacity === "0") return;
        wide.push({
          tag: el.tagName,
          cls: typeof el.className === "string" ? el.className : "",
          left: Math.round(r.left),
          right: Math.round(r.right),
          w: Math.round(r.width),
        });
      }
    });
    return {
      scrollWidth: de.scrollWidth,
      clientWidth: de.clientWidth,
      innerWidth: window.innerWidth,
      docHeight: de.scrollHeight,
      overflowX: de.scrollWidth > window.innerWidth + 1,
      wide: wide.slice(0, 12),
      sections: Array.from(document.querySelectorAll("section[id]")).map((s) => ({
        id: s.id,
        top: Math.round(s.getBoundingClientRect().top + window.scrollY),
        height: Math.round(s.offsetHeight),
      })),
    };
  });

  const pageReport = { viewport: vp, metrics, consoleErrors, shots: [] };

  for (const id of SECTIONS) {
    const section = await page.evaluate((sid) => {
      const el = document.getElementById(sid);
      if (!el) return null;
      return { top: Math.round(el.getBoundingClientRect().top + window.scrollY), height: Math.round(el.offsetHeight) };
    }, id);
    if (!section) continue;

    const scrollTo = Math.max(0, section.top - 10);
    await page.evaluate((y) => window.scrollTo(0, y), scrollTo);
    await page.waitForTimeout(700);
    const file = path.join(OUT, `${vp.name}-${id}.png`);
    await page.screenshot({ path: file, fullPage: false });
    pageReport.shots.push({ id, scrollTo, file: path.relative(process.cwd(), file) });
  }

  report.pages.push(pageReport);
  await context.close();
}

await browser.close();
fs.writeFileSync(path.join(process.cwd(), "qa", "report.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
