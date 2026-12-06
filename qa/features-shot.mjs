import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu"],
});

const errors = [];

const shoot = async (name, viewport) => {
  const page = await browser.newPage({ viewport });
  page.on("pageerror", (e) => errors.push(`${name}: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`${name}: ${m.text()}`);
  });
  await page.addInitScript(() => sessionStorage.setItem("codesk:intro", "1"));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForFunction(
    () => !document.documentElement.classList.contains("is-loading"),
    { timeout: 15000 },
  );
  await page.waitForTimeout(800);

  const anchor = async (sel, offset = 80) => {
    await page.evaluate(
      ([s, o]) => {
        const el = document.querySelector(s);
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - o);
      },
      [sel, offset],
    );
    await page.waitForTimeout(1300);
  };

  // Row 1: sales + crm cards
  await anchor(".bento-card:nth-child(1)");
  await page.screenshot({ path: `qa/shots/bento-${name}-1.png` });

  // Row 2: hrm + accounting + marketplace
  await anchor(".bento-card:nth-child(3)");
  await page.screenshot({ path: `qa/shots/bento-${name}-2.png` });

  // Card 6: intelligence
  await anchor(".bento-card:nth-child(6)");
  await page.screenshot({ path: `qa/shots/bento-${name}-3.png` });

  await page.close();
};

await shoot("desktop", { width: 1440, height: 900 });
await shoot("mobile", { width: 390, height: 844 });

console.log(JSON.stringify({ errors }, null, 1));
await browser.close();
