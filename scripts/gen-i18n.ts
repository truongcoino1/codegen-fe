import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, "..");
const localesRoot = path.join(projectRoot, "locales");

const langs = fs.readdirSync(localesRoot);

// Keep keys in sync across all locale/common.json files
const allKeys = new Set<string>();

const localeData: Record<string, Record<string, string>> = {};

for (const lang of langs) {
  const file = path.join(localesRoot, lang, "common.json");
  if (!fs.existsSync(file)) continue;
  const json = JSON.parse(fs.readFileSync(file, "utf8"));
  localeData[lang] = json;
  Object.keys(json).forEach((k) => allKeys.add(k));
}

// Ensure all languages have all keys
for (const lang of langs) {
  const file = path.join(localesRoot, lang, "common.json");
  const current = localeData[lang] ?? {};
  for (const key of allKeys) {
    if (!(key in current)) {
      current[key] = lang === "en" ? key : "";
    }
  }
  fs.writeFileSync(file, JSON.stringify(current, null, 2), "utf8");
  console.log("updated", file);
}

console.log("✅ i18n keys synced across locales");
