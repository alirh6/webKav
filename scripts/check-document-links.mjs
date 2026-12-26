import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, extname, isAbsolute, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const ignoredDirectories = new Set([".git", ".zcode", "node_modules", "dist", "coverage", "generated"]);

function withoutFences(text) {
  return text.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[^\n]*$/gm, "");
}

function anchorsFor(text) {
  const anchors = new Set();
  const repetitions = new Map();
  for (const match of text.matchAll(/\b(?:id|name)=["']([^"']+)["']/g)) anchors.add(match[1]);
  for (const match of withoutFences(text).matchAll(/^ {0,3}#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
    const slug = match[1]
      .replace(/<[^>]*>/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, "")
      .trim()
      .replace(/\s/g, "-");
    const count = repetitions.get(slug) ?? 0;
    repetitions.set(slug, count + 1);
    anchors.add(count ? `${slug}-${count}` : slug);
  }
  return anchors;
}

async function markdownFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = resolve(directory, entry.name);
    if (entry.isDirectory() && !ignoredDirectories.has(entry.name)) files.push(...await markdownFiles(fullPath));
    else if (entry.isFile() && extname(entry.name).toLowerCase() === ".md") files.push(fullPath);
  }
  return files.sort();
}

export async function checkDocumentLinks(root) {
  root = resolve(root);
  const files = await markdownFiles(root);
  const issues = [];
  let checkedLinks = 0;
  const anchorCache = new Map();

  for (const file of files) {
    const text = withoutFences(await readFile(file, "utf8"))
      .replace(/(?<!`)(`+)(?!`)[^\n]*?(?<!`)\1(?!`)/g, (code) => " ".repeat(code.length));
    const references = new Map(
      [...text.matchAll(/^\s*\[([^\]]+)\]:\s*<?([^\s>]+)>?/gm)]
        .map((match) => [match[1].toLowerCase(), match[2]]),
    );
    const links = [
      ...[...text.matchAll(/!?\[[^\]\n]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+["'][^\n]*["'])?\s*\)/g)]
        .map((match) => ({ target: match[1] ?? match[2], index: match.index })),
      ...[...text.matchAll(/\b(?:href|src)=["']([^"']+)["']/g)]
        .map((match) => ({ target: match[1], index: match.index })),
      ...[...text.matchAll(/!?\[([^\]\n]+)\]\[([^\]\n]*)\]/g)]
        .map((match) => ({ target: references.get((match[2] || match[1]).toLowerCase()), index: match.index })),
    ];

    for (const link of links) {
      const source = relative(root, file).replaceAll("\\", "/");
      const line = text.slice(0, link.index).split("\n").length;
      if (!link.target) {
        issues.push({ code: "UNKNOWN_REFERENCE_LINK", source, line });
        continue;
      }
      if (/^[a-z][a-z\d+.-]*:/i.test(link.target) || link.target.startsWith("//")) continue;
      checkedLinks++;
      let decoded;
      try {
        decoded = decodeURIComponent(link.target);
      } catch {
        issues.push({ code: "INVALID_LINK_ENCODING", source, line, target: link.target });
        continue;
      }
      const hashIndex = decoded.indexOf("#");
      const fragment = hashIndex >= 0 ? decoded.slice(hashIndex + 1) : "";
      const path = (hashIndex >= 0 ? decoded.slice(0, hashIndex) : decoded).split("?")[0];
      const target = path ? resolve(path.startsWith("/") ? root : dirname(file), path.replace(/^\//, "")) : file;
      try {
        const entry = await stat(target);
        if (fragment && entry.isFile() && extname(target).toLowerCase() === ".md") {
          if (!anchorCache.has(target)) anchorCache.set(target, anchorsFor(await readFile(target, "utf8")));
          if (!anchorCache.get(target).has(fragment)) {
            issues.push({ code: "MISSING_ANCHOR", source, line, target: link.target });
          }
        }
      } catch (error) {
        issues.push({ code: "MISSING_LINK_TARGET", source, line, target: link.target, detail: error.code });
      }
    }
  }

  issues.sort((a, b) => a.source.localeCompare(b.source, "en") || a.line - b.line || a.code.localeCompare(b.code, "en"));
  return { ok: issues.length === 0, markdownFiles: files.length, checkedLinks, issues,
    scope: "Explicit Markdown/reference links and HTML href/src; local targets and Markdown anchors only. Scientific validity and external URLs are not evaluated." };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const directoryIndex = args.indexOf("--root");
  const root = directoryIndex >= 0 ? args[directoryIndex + 1] : process.cwd();
  if (!root || (directoryIndex >= 0 && root.startsWith("--"))) {
    console.error("--root requires a directory");
    process.exitCode = 2;
  } else {
    try {
      const report = await checkDocumentLinks(root);
      console.log(args.includes("--json") ? JSON.stringify(report, null, 2)
        : `Document links: ${report.ok ? "PASS" : "FAIL"}; files=${report.markdownFiles} links=${report.checkedLinks}\n${report.issues.map((item) => `${item.code} ${item.source}:${item.line} ${item.target ?? ""}`).join("\n")}`);
      process.exitCode = report.ok ? 0 : 1;
    } catch (error) {
      console.error(error.message);
      process.exitCode = 2;
    }
  }
}
