import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.join(__dirname, "..");
const iconsDir = path.join(projectRoot, "public", "icons");
const outDir = path.join(projectRoot, "src", "generated");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(iconsDir).filter((f) => f.endsWith(".svg"));

const components: string[] = [];
const exports: string[] = [];

for (const file of files) {
  const svg = fs.readFileSync(path.join(iconsDir, file), "utf8");
  const base = path.basename(file, ".svg");
  const pascal = base
    .split(/[-_]/g)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
  const compName = `Icon${pascal}`;
  components.push(`export const ${compName} = (props: React.SVGProps<SVGSVGElement>) => ${svg.replace(
    "<svg",
    "<svg {...props}"
  )};`);
  exports.push(compName);
}

const content = `import React from "react";

${components.join("\n\n")}

export const icons = { ${exports.join(", ")} };
`;

fs.writeFileSync(path.join(outDir, "icons.tsx"), content, "utf8");

console.log("✅ Generated src/generated/icons.tsx");
