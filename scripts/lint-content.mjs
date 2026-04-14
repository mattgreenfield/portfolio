import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const includeExtensions = new Set([".md", ".liquid"]);
const ignoreDirs = new Set([".git", "node_modules", "_site"]);

const errors = [];

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      if (!ignoreDirs.has(entry.name)) {
        walk(fullPath);
      }
      continue;
    }

    if (entry.isFile() && includeExtensions.has(path.extname(entry.name))) {
      lintFile(fullPath);
    }
  }
}

function lineNumber(content, index) {
  return content.slice(0, index).split("\n").length;
}

function addError(file, content, index, message) {
  errors.push(`${path.relative(rootDir, file)}:${lineNumber(content, index)} ${message}`);
}

function isExternalOrAnchor(target) {
  return (
    target.startsWith("http://") ||
    target.startsWith("https://") ||
    target.startsWith("mailto:") ||
    target.startsWith("tel:") ||
    target.startsWith("#") ||
    target.startsWith("/")
  );
}

function trimMarkdownTarget(rawTarget) {
  const trimmed = rawTarget.trim();
  const titleIndex = trimmed.indexOf(' "');
  return titleIndex === -1 ? trimmed : trimmed.slice(0, titleIndex);
}

function lintFile(file) {
  const content = fs.readFileSync(file, "utf8");
  const contentWithoutCodeFences = content.replace(/```[\s\S]*?```/g, "");

  const emptyMarkdownLink = /\[[^\]]*\]\(\s*\)/g;
  for (const match of contentWithoutCodeFences.matchAll(emptyMarkdownLink)) {
    addError(file, contentWithoutCodeFences, match.index ?? 0, "Empty markdown link target found.");
  }

  const markdownLink = /\[[^\]]+\]\(([^)]+)\)/g;
  for (const match of contentWithoutCodeFences.matchAll(markdownLink)) {
    const rawTarget = match[1] ?? "";
    const target = trimMarkdownTarget(rawTarget);

    if (target.startsWith("www.")) {
      addError(file, contentWithoutCodeFences, match.index ?? 0, `Protocol-less markdown link target: ${target}`);
      continue;
    }

    if (
      !isExternalOrAnchor(target) &&
      !target.startsWith("{%") &&
      !target.startsWith("{{") &&
      !target.includes("://")
    ) {
      const withoutFragment = target.split("#")[0].split("?")[0];
      if (!withoutFragment) {
        continue;
      }

      const resolved = path.resolve(path.dirname(file), withoutFragment);
      if (!fs.existsSync(resolved)) {
        addError(file, contentWithoutCodeFences, match.index ?? 0, `Potentially broken relative markdown link: ${target}`);
      }
    }
  }

  const emptyHref = /href\s*=\s*["']\s*["']/g;
  for (const match of contentWithoutCodeFences.matchAll(emptyHref)) {
    addError(file, contentWithoutCodeFences, match.index ?? 0, "Empty href attribute found.");
  }

  const protocolLessHref = /href\s*=\s*["']www\.[^"']+["']/g;
  for (const match of contentWithoutCodeFences.matchAll(protocolLessHref)) {
    addError(file, contentWithoutCodeFences, match.index ?? 0, "Protocol-less href attribute found.");
  }

  const badBlankTarget = /target\s*=\s*["']__blank["']/g;
  for (const match of contentWithoutCodeFences.matchAll(badBlankTarget)) {
    addError(file, contentWithoutCodeFences, match.index ?? 0, "Invalid target=\"__blank\" found.");
  }
}

walk(rootDir);

if (errors.length > 0) {
  console.error("Content lint failed:\n");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Content lint passed.");
