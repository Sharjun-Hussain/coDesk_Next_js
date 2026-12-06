import fs from "node:fs";
import path from "node:path";

const files = fs.readdirSync("styles").filter((f) => f.endsWith(".css"));

for (const file of files) {
  const css = fs.readFileSync(path.join("styles", file), "utf8");
  const lines = css.split("\n");
  let selector = "";

  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.endsWith("{")) selector = trimmed.slice(0, -1).trim();
    else if (trimmed === "}") selector = "";
    else if (/^color: var\(--accent\);/.test(trimmed) || /^color: rgba\(var\(--accent-rgb\)/.test(trimmed)) {
      console.log(`${file}:${i + 1}  ${selector}`);
    }
  });
}
