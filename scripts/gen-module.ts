import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rawName = process.argv[2];

if (!rawName) {
  console.error("Usage: tsx scripts/gen-module.ts <module-name>");
  process.exit(1);
}

const kebabName = rawName
  .trim()
  .replace(/\s+/g, "-")
  .replace(/_/g, "-")
  .toLowerCase();

const pascalName = kebabName
  .split("-")
  .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
  .join("");

const camelName = pascalName.charAt(0).toLowerCase() + pascalName.slice(1);

const projectRoot = path.join(__dirname, "..");
const srcRoot = path.join(projectRoot, "src");
const modulesRoot = path.join(srcRoot, "modules");
const appRoot = path.join(projectRoot, "app");

const moduleRoot = path.join(modulesRoot, kebabName);
const componentsDir = path.join(moduleRoot, "components");
const hooksDir = path.join(moduleRoot, "hooks");
const apiDir = path.join(moduleRoot, "api");

const ensureDir = (dir: string) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const writeIfMissing = (filePath: string, content: string) => {
  if (fs.existsSync(filePath)) {
    console.log("skip", filePath);
    return;
  }
  fs.writeFileSync(filePath, content, "utf8");
  console.log("created", filePath);
};

ensureDir(componentsDir);
ensureDir(hooksDir);
ensureDir(apiDir);

const pageComponent = `import React from "react";
import { use${pascalName}List } from "../hooks/use${pascalName}List";

export const ${pascalName}Page: React.FC = () => {
  const { data, isLoading, error } = use${pascalName}List();

  if (isLoading) return <div>Loading ${kebabName}...</div>;
  if (error) return <div>Error loading ${kebabName}</div>;

  return (
    <div>
      <h1>${pascalName} Page</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};
`;

const hookContent = `import { useQuery } from "@tanstack/react-query";
import { fetch${pascalName}List } from "../api/${camelName}.api";
import type { ${pascalName} } from "../types";

export const ${camelName}Keys = {
  all: ["${camelName}"] as const,
  list: () => [...${camelName}Keys.all, "list"] as const,
};

export const use${pascalName}List = () => {
  return useQuery<${pascalName}[]>({
    queryKey: ${camelName}Keys.list(),
    queryFn: fetch${pascalName}List,
  });
};
`;

const apiContent = `import type { ${pascalName} } from "../types";

const BASE_URL = "/api/${kebabName}";

export async function fetch${pascalName}List(): Promise<${pascalName}[]> {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch ${kebabName}");
  return res.json();
}
`;

const typesContent = `export interface ${pascalName} {
  id: string;
  name: string;
}
`;

const indexContent = `export * from "./components/${pascalName}Page";
export * from "./hooks/use${pascalName}List";
export * from "./api/${camelName}.api";
export * from "./types";
`;

writeIfMissing(path.join(componentsDir, `${pascalName}Page.tsx`), pageComponent);
writeIfMissing(path.join(hooksDir, `use${pascalName}List.ts`), hookContent);
writeIfMissing(path.join(apiDir, `${camelName}.api.ts`), apiContent);
writeIfMissing(path.join(moduleRoot, "types.ts"), typesContent);
writeIfMissing(path.join(moduleRoot, "index.ts"), indexContent);

// Next App Router route
const routeDir = path.join(appRoot, kebabName);
ensureDir(routeDir);
const routePage = `import { ${pascalName}Page } from "@/src/modules/${kebabName}";

export default function Page() {
  return <${pascalName}Page />;
}
`;
writeIfMissing(path.join(routeDir, "page.tsx"), routePage);

// Update routes config
const routesConfigPath = path.join(srcRoot, "config", "routes.config.ts");
if (fs.existsSync(routesConfigPath)) {
  const content = fs.readFileSync(routesConfigPath, "utf8");
  const marker = "// New routes will be appended here by the generator";
  if (content.includes(marker)) {
    const insert = `  {
  path: "/${kebabName}",
  label: "${pascalName}",
  icon: "${camelName}",
  showInMenu: true,
  module: "${kebabName}",
},
`;
    const updated = content.replace(marker, `${insert}  ${marker}`);
    fs.writeFileSync(routesConfigPath, updated, "utf8");
    console.log("updated routes.config.ts");
  }
}

console.log("✅ Module generated:", kebabName);
