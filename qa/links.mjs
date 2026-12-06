import { chromium } from "playwright-core";

const BASE = process.env.QA_URL || "http://localhost:3000";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(BASE, { waitUntil: "networkidle" });

const report = await page.evaluate(() => {
  const ids = [...document.querySelectorAll("[id]")].map((el) => el.id);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  const anchors = [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute("href"));
  const brokenAnchors = [...new Set(anchors)].filter(
    (href) => href !== "#" && !document.querySelector(href),
  );
  const imagesWithoutAlt = [...document.querySelectorAll("img")].filter(
    (img) => !img.hasAttribute("alt"),
  ).length;
  const headings = [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => ({
    level: Number(h.tagName.slice(1)),
    text: h.textContent.trim().replace(/\s+/g, " ").slice(0, 70),
  }));
  const h1Count = headings.filter((h) => h.level === 1).length;
  return {
    duplicateIds: [...new Set(duplicates)],
    anchors: [...new Set(anchors)],
    brokenAnchors,
    imagesWithoutAlt,
    h1Count,
    headings,
  };
});

console.log(JSON.stringify(report, null, 2));
await browser.close();
