import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import ts from "typescript";

const directory = resolve(import.meta.dirname, "..");
const samples = JSON.parse(await readFile(resolve(directory, "examples/generated/index.json"), "utf8"));
const files = samples.map(({ file }) => file).filter((file) => file.endsWith(".ts"));
if (!files.length || files.some((file) => !/^L-[a-z0-9-]+\.ts$/.test(file)))
  throw Error("Missing or invalid TypeScript samples. Run npm run build:site first.");
const config = ts.readConfigFile(resolve(directory, "tsconfig.json"), ts.sys.readFile);
if (config.error) throw Error(ts.flattenDiagnosticMessageText(config.error.messageText, "\n"));
const settings = ts.parseJsonConfigFileContent(config.config, ts.sys, directory, {
  noEmit: true,
  types: ["node"],
  moduleDetection: ts.ModuleDetectionKind.Force,
});
const program = ts.createProgram(files.map((file) => resolve(directory, "examples/generated", file)), settings.options);
const issues = [...settings.errors, ...ts.getPreEmitDiagnostics(program)];
const report = {
  compiler: ts.version,
  strict: settings.options.strict,
  files,
  errors: issues.map((issue) => ({
    code: issue.code,
    file: issue.file?.fileName,
    position: issue.start === undefined ? null : issue.file?.getLineAndCharacterOfPosition(issue.start),
    message: ts.flattenDiagnosticMessageText(issue.messageText, "\n"),
  })),
};
await writeFile(resolve(directory, "reports/generated/example-types.json"), JSON.stringify(report, null, 2) + "\n");
if (issues.length) {
  console.error(ts.formatDiagnostics(issues, {
    getCanonicalFileName: (name) => name,
    getCurrentDirectory: () => directory,
    getNewLine: () => "\n",
  }));
  process.exitCode = 1;
}
console.log(`${files.length} TypeScript samples, compiler ${ts.version}, ${issues.length} diagnostics`);
