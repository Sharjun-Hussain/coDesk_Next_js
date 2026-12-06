import fs from "node:fs";
import path from "node:path";

const files = [];
for (const root of ["styles"]) {
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".css")) files.push(full);
    }
  };
  walk(root);
}

const rules = [
  // single- or double-digit alphas: 0.4 / 0.40-0.49 / 0.5 / 0.50-0.59
  [/(?<![-a-z])color: rgba\(8, 9, 10, 0\.(?:4\d?|5\d?)\)/g, "color: rgba(8, 9, 10, 0.62)"],
  [/(?<![-a-z])color: rgba\(242, 241, 236, 0\.(?:3\d?|4\d?)\)/g, "color: rgba(242, 241, 236, 0.52)"],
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
