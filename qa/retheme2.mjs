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

const rules = [
  // Paper-side text: raise low-alpha ink until it clears AA (4.5:1 on #f2f1ec).
  // Lookbehind skips background-color / text-decoration-color / stop-color.
  [/(?<![-a-z])color: rgba\(8, 9, 10, 0\.(?:4\d|5\d)\)/g, "color: rgba(8, 9, 10, 0.62)"],
  // Dark-side text: raise low-alpha paper until it clears AA on #08090a.
  [/(?<![-a-z])color: rgba\(242, 241, 236, 0\.(?:3\d|4\d)\)/g, "color: rgba(242, 241, 236, 0.52)"],
  // Muted grey was 4.17:1 on the dark background.
  [/--muted-2: #6e746f;/g, "--muted-2: #787e79;"],
  // Old orange rgba literals -> logo orange (rgb 255, 138, 26).
  [/255, 107, 53/g, "255, 138, 26"],
];

let changed = 0;
for (const file of files) {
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
