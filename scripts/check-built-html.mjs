import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const siteDir = path.join(rootDir, "_site");
const errors = [];

if (!fs.existsSync(siteDir)) {
  console.error("Build output not found: _site directory is missing. Run `npm run build` first.");
  process.exit(1);
}

function walkHtmlFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(fullPath);
      continue;
    }

    if (entry.isFile() && fullPath.endsWith(".html")) {
      lintHtmlFile(fullPath);
    }
  }
}

function lineNumber(content, index) {
  return content.slice(0, index).split("\n").length;
}

function addError(file, content, index, message) {
  const relPath = path.relative(rootDir, file);
  errors.push(`${relPath}:${lineNumber(content, index)} ${message}`);
}

function lintHtmlFile(file) {
  const content = fs.readFileSync(file, "utf8");

  const badBlankTarget = /target\s*=\s*["']__blank["']/gi;
  for (const match of content.matchAll(badBlankTarget)) {
    addError(file, content, match.index ?? 0, "Invalid target=\"__blank\" found.");
  }

  const emptyHref = /href\s*=\s*["']\s*["']/gi;
  for (const match of content.matchAll(emptyHref)) {
    addError(file, content, match.index ?? 0, "Empty href attribute found.");
  }

  const protocolLessHref = /href\s*=\s*["']www\.[^"']+["']/gi;
  for (const match of content.matchAll(protocolLessHref)) {
    addError(file, content, match.index ?? 0, "Protocol-less href attribute found.");
  }

  const inlineOnClick = /\sonclick\s*=\s*["'][^"']*["']/gi;
  for (const match of content.matchAll(inlineOnClick)) {
    addError(file, content, match.index ?? 0, "Inline onclick handler found.");
  }

  const alpineCdn = /https:\/\/unpkg\.com\/alpinejs/gi;
  for (const match of content.matchAll(alpineCdn)) {
    addError(file, content, match.index ?? 0, "Alpine CDN reference found in built HTML.");
  }

  const externalBlankLink = /<a\b[^>]*target\s*=\s*["']_blank["'][^>]*>/gi;
  for (const match of content.matchAll(externalBlankLink)) {
    const anchorTag = match[0] ?? "";
    const hasNoOpener = /rel\s*=\s*["'][^"']*\bnoopener\b[^"']*["']/i.test(anchorTag);
    const hasNoReferrer = /rel\s*=\s*["'][^"']*\bnoreferrer\b[^"']*["']/i.test(anchorTag);
    if (!hasNoOpener || !hasNoReferrer) {
      addError(file, content, match.index ?? 0, "target=\"_blank\" link missing rel=\"noopener noreferrer\".");
    }
  }

  const semanticLeak = /<main\b[^>]*>[\s\n\r]*<li\b/gi;
  for (const match of content.matchAll(semanticLeak)) {
    addError(file, content, match.index ?? 0, "Found <li> as a direct child of <main>; likely include variable leakage.");
  }
}

walkHtmlFiles(siteDir);

if (errors.length > 0) {
  console.error("Built HTML checks failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Built HTML checks passed.");
