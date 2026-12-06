import fs from "node:fs";
import path from "node:path";

const roots = ["styles", "components", "app", "data"];
const files = [];

for (const root of roots) {
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(css|jsx?|mjs)$/.test(entry.name)) files.push(full);
    }
  };
  walk(root);
}

const cssRules = [
  // lime rgba() -> token-based rgba (comma syntax keeps parsing safe everywhere)
  [/rgba\(215,\s*255,\s*63,/gi, "rgba(var(--accent-rgb),"],
  [/rgb\(215,\s*255,\s*63/gi, "rgb(var(--accent-rgb)"],
  [/215,\s*255,\s*63/g, "var(--accent-rgb)"],
  [/--acid/g, "--accent"],
  [/#e6ff7a/gi, "#a47bff"],
  [/#ff6b35/gi, "#ff8a1a"],
  [/#d7ff3f/gi, "#8f5bff"],
  [/d7ff3f/gi, "8f5bff"],
];

// JSX/JS: inline styles + Satori (opengraph-image) resolve no CSS variables ->
// emit literal violet instead of var(). Hex + token renames stay identical.
const jsRules = [
  [/rgba\(215,\s*255,\s*63,\s*([^)]*)\)/gi, "rgba(143, 91, 255, $1)"],
  [/rgb\(215,\s*255,\s*63,\s*([^)]*)\)/gi, "rgb(143, 91, 255, $1)"],
  [/215,\s*255,\s*63/g, "143, 91, 255"],
  [/--acid/g, "--accent"],
  [/#e6ff7a/gi, "#a47bff"],
  [/#ff6b35/gi, "#ff8a1a"],
  [/#d7ff3f/gi, "#8f5bff"],
  [/d7ff3f/gi, "8f5bff"],
];

let changed = 0;
for (const file of files) {
  const isCss = file.endsWith(".css");
  const rules = isCss ? cssRules : jsRules;
  const before = fs.readFileSync(file, "utf8");
  let after = before;
  for (const [pattern, value] of rules) after = after.replace(pattern, value);
  if (after !== before) {
    fs.writeFileSync(file, after, "utf8");
    changed += 1;
    console.log("updated", file);
  }
}
console.log(`\n${changed}/${files.length} files changed`);
