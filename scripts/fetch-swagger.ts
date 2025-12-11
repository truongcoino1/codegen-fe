/**
 * Fetch swagger.json from API and save locally
 */

const url = process.argv[2] || "https://api.tcicos.com/swagger/v1/swagger.json";
const output = process.argv[3] || "./swagger.json";

console.log(`📥 Fetching from: ${url}`);

fetch(url)
  .then(res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
  })
  .then(data => {
    const fs = require('fs');
    fs.writeFileSync(output, JSON.stringify(data, null, 2));
    console.log(`✅ Saved to: ${output}`);
    console.log(`\n▶️  Now run: npm run gen:api -- --url=${output}`);
  })
  .catch(err => {
    console.error(`❌ Error: ${err.message}`);
    console.log(`\n💡 Tips:`);
    console.log(`  - Check if the API is accessible`);
    console.log(`  - Try with VPN if needed`);
    console.log(`  - Or get swagger.json from backend team`);
    process.exit(1);
  });
