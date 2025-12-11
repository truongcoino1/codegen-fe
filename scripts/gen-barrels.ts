import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "..");
const srcRoot = path.join(projectRoot, "src");

function generateBarrel(dir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = entries.filter((e) => e.isFile() && /\.tsx?$/.test(e.name) && e.name !== "index.ts");
  const exportLines = files.map((f) => {
    const base = f.name.replace(/\.tsx?$/, "");
    return `export * from "./${base}";`;
  });
  if (!exportLines.length) return;
  fs.writeFileSync(path.join(dir, "index.ts"), exportLines.join("\n") + "\n", "utf8");
  console.log("index.ts generated in", dir);
}

function walk(dir: string) {
  generateBarrel(dir);
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    if (e.isDirectory()) {
      walk(path.join(dir, e.name));
    }
  }
}

walk(srcRoot);

console.log("✅ Barrel files generated");
