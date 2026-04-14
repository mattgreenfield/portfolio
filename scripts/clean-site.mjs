import fs from "node:fs";
import path from "node:path";

const siteDir = path.join(process.cwd(), "_site");

fs.rmSync(siteDir, { recursive: true, force: true });
console.log("Cleaned _site output directory.");
