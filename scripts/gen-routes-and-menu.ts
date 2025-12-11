import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { routesConfig } from "../src/config/routes.config";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectRoot = path.join(__dirname, "..");
const generatedRoot = path.join(projectRoot, "src", "generated");

if (!fs.existsSync(generatedRoot)) fs.mkdirSync(generatedRoot, { recursive: true });

const routesTsx = `import React from "react";
import Link from "next/link";

export const routes = ${JSON.stringify(routesConfig, null, 2)};
`;

const menuTsx = `import React from "react";
import Link from "next/link";
import { routes } from "./routes";

export const MainMenu: React.FC = () => {
  const menuItems = routes.filter((r) => r.showInMenu);
  return (
    <nav className="flex gap-4 py-4">
      {menuItems.map((item) => (
        <Link key={item.path} href={item.path}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
};
`;

fs.writeFileSync(path.join(generatedRoot, "routes.tsx"), routesTsx, "utf8");
fs.writeFileSync(path.join(generatedRoot, "menu.tsx"), menuTsx, "utf8");

console.log("✅ Generated src/generated/routes.tsx and menu.tsx");
