import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForFunction(() => !document.documentElement.classList.contains("is-loading"), { timeout: 15000 });

if (process.argv.includes("--open-all")) {
  await page.evaluate(() => {
    document.querySelectorAll(".ind-item").forEach((el) => el.setAttribute("data-open", "true"));
    document.querySelectorAll(".ind-panel").forEach((el) => {
      el.style.gridTemplateRows = "1fr";
    });
  });
  await page.waitForTimeout(900);
}

// Scroll through the whole page so reveal animations run and everything is visible.
await page.evaluate(async () => {
  const height = document.body.scrollHeight;
  for (let y = 0; y < height; y += 600) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(800);

const failures = await page.evaluate(() => {
  const parse = (value) => {
    const m = value.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    if (parts.length === 3) parts.push(1);
    if (parts.some(Number.isNaN)) return null;
    return parts;
  };

  const lum = ([r, g, b]) => {
    const f = (c) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };

  const over = (fg, bg) => {
    const a = fg[3];
    return [
      fg[0] * a + bg[0] * (1 - a),
      fg[1] * a + bg[1] * (1 - a),
      fg[2] * a + bg[2] * (1 - a),
      1,
    ];
  };

  const ratio = (a, b) => {
    const la = lum(a);
    const lb = lum(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };

  const effectiveBg = (el) => {
    let node = el;
    let stack = [];
    while (node && node !== document.documentElement) {
      const bg = parse(getComputedStyle(node).backgroundColor);
      if (bg && bg[3] > 0) {
        stack.push(bg);
        if (bg[3] === 1) break;
      }
      node = node.parentElement;
    }
    let base = [8, 9, 10, 1]; // page fallback (dark)
    for (let i = stack.length - 1; i >= 0; i -= 1) base = over(stack[i], base);
    return base;
  };

  const describe = (el) => {
    const cls = (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).join(".") : "");
    return el.tagName.toLowerCase() + cls;
  };

  const results = [];
  const seen = new Set();

  for (const el of document.querySelectorAll("body *")) {
    if (!el.firstChild) continue;
    const hasText = [...el.childNodes].some(
      (n) => n.nodeType === 3 && n.textContent.trim().length > 0,
    );
    if (!hasText) continue;

    const style = getComputedStyle(el);
    if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) < 0.1) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;

    const fg = parse(style.color);
    if (!fg) continue;
    const bg = effectiveBg(el);
    const blended = over(fg, bg);
    const r = ratio(blended, bg);

    const size = parseFloat(style.fontSize);
    const weight = Number(style.fontWeight) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const need = large ? 3 : 4.5;

    if (r < need) {
      const key = describe(el) + style.color + Math.round(r * 10);
      if (seen.has(key)) continue;
      seen.add(key);
      results.push({
        el: describe(el),
        color: style.color,
        bg: `rgb(${bg.slice(0, 3).map(Math.round).join(", ")})`,
        ratio: Math.round(r * 100) / 100,
        need,
        size,
        text: el.textContent.trim().slice(0, 40),
      });
    }
  }
  return results;
});

console.log(JSON.stringify(failures, null, 1));
console.log(`\n${failures.length} contrast failures`);
await browser.close();
