import { copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const labHelpers = {
  browser: ["clock", "markup"],
  documents: ["markup"],
  data: [],
  transport: [],
  timing: ["clock", "data"],
  recovery: [],
};

export function practicePaths(dir, item) {
  const runner = dir + "/run.mjs";
  if (dir === "labs") {
    const name = item.hint.match(/labs\/(\w+)\.mjs/)?.[1];
    if (!Object.hasOwn(labHelpers, name)) throw Error("Unknown lab module: " + item.id);
    return [...[name, ...labHelpers[name]].map((module) => "labs/" + module + ".mjs"), runner];
  }
  const id = item.id;
  if (!/^P-(?:[0-9]{3}|[A-E])$/.test(id)) throw Error("Unknown project: " + id);
  if (dir === "projects/01") {
    const folder = dir + "/" + id;
    const files = [folder + "/solution.mjs", folder + "/acceptance.mjs"];
    if (existsSync(folder + "/fixture.html")) files.unshift(folder + "/fixture.html");
    if (["P-001", "P-002", "P-003", "P-007", "P-008", "P-009"].includes(id)) files.push(dir + "/files.mjs");
    if (["P-004", "P-005", "P-009", "P-010"].includes(id)) files.push(dir + "/http.mjs");
    return [...files, runner];
  }
  const files = [dir + "/" + id + ".mjs", dir + "/lab.mjs"];
  if (dir === "projects/21" && id === "P-D") files.push(dir + "/document-samples.mjs", dir + "/document-reading.mjs");
  if (dir === "projects/11" && /^P-0(?:1[5-9]|20)$/.test(id)) files.push(dir + "/browser.mjs");
  return [...files, runner];
}

export const integratedPaths = [
  "projects/integrated/catalog.mjs", "projects/integrated/storage.mjs", "projects/integrated/interrupt.mjs",
  "projects/integrated/run.mjs", "projects/integrated/guide.json", "tests/integrated-project.test.mjs",
];

const copied = new Map();
export async function copySources(paths) {
  const sources = [];
  for (const path of paths) {
    if (!copied.has(path)) {
      const file = path === "tests/integrated-project.test.mjs"
        ? "projects-integrated-tests.mjs.txt" : path.replaceAll("/", "-") + ".txt";
      if (!/^(labs|projects)-[A-Za-z0-9-]+\.(mjs|html|json)\.txt$/.test(file)) throw Error("Invalid practice file: " + file);
      await copyFile(path, "site/examples/" + file);
      copied.set(path, { path, file });
    }
    sources.push(copied.get(path));
  }
  return sources;
}
