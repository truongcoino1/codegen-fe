/**
 * Generate React Query hooks from existing api.ts file
 * This is useful when you already have the OpenAPI TypeScript types generated
 * but need to regenerate hooks and types
 */

import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { execSync } from "node:child_process";

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

// Parse command line arguments
const args = process.argv.slice(2);
const specPath = args.find((arg) => arg.startsWith("--spec="))?.split("=")[1] || "./src/api/api.ts";
const swaggerUrl = args.find((arg) => arg.startsWith("--url="))?.split("=")[1];
const outputPath = args.find((arg) => arg.startsWith("--output="))?.split("=")[1] || "./src/api";

if (!swaggerUrl) {
  console.error(`
❌ Error: --url parameter is required to fetch the OpenAPI spec

Usage: tsx scripts/gen-api-from-existing.ts --url=<swagger-url> [options]

Options:
  --url=<url>           Swagger/OpenAPI specification URL (required)
  --spec=<path>         Path to existing api.ts file (default: ./src/api/api.ts)
  --output=<path>       Output directory (default: ./src/api)

Example:
  tsx scripts/gen-api-from-existing.ts --url=https://api.tcicos.com/swagger/v1/swagger.json
  tsx scripts/gen-api-from-existing.ts --url=./swagger.json --output=./src/api
  `);
  process.exit(1);
}

console.log(`
🚀 Generating React Query hooks from existing types...
📖 Spec file: ${specPath}
📥 Swagger URL: ${swaggerUrl}
📤 Output path: ${outputPath}
`);

// Run the main generator with the URL
try {
  execSync(
    `tsx scripts/gen-api-v2.ts --url="${swaggerUrl}" --output="${outputPath}"`,
    {
      cwd: projectRoot,
      stdio: "inherit",
    }
  );
  
  console.log("\n✅ Successfully generated hooks and types!");
} catch (error) {
  console.error("\n❌ Error generating hooks:");
  console.error(error);
  process.exit(1);
}
