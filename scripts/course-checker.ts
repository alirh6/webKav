import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { CourseDataLoadError, dataDirectory, loadCourseData } from "../src/course-checker/load.js";
import { createReport, formatJsonReport, formatReport } from "../src/course-checker/report.js";
import { validateCourse } from "../src/course-checker/validate.js";

export async function main(args = process.argv.slice(2)): Promise<number> {
  let directory = dataDirectory;
  const json = args.includes("--json");
  let help = false;
  let argumentError: string | undefined;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--json") continue;
    if (arg === "--help" || arg === "-h") { help = true; continue; }
    if (arg === "--data-dir") {
      const value = args[++i];
      if (!value || value.startsWith("--")) { argumentError = "--data-dir requires a directory path."; break; }
      directory = resolve(value);
    } else if (arg?.startsWith("--data-dir=")) {
      const value = arg.slice("--data-dir=".length);
      if (!value) { argumentError = "--data-dir requires a directory path."; break; }
      directory = resolve(value);
    } else { argumentError = `Unknown argument: ${arg}. Use --help for usage.`; break; }
  }
  if (help && !argumentError) {
    const usage = "Usage: course-checker [--data-dir <directory>] [--json]\nChecks schema v1 structure and planning consistency offline; it does not certify mastery or source accuracy.";
    console.log(json ? JSON.stringify({ usage }) : usage);
    return 0;
  }
  const format = json ? formatJsonReport : formatReport;
  if (argumentError) {
    console.log(format(createReport([{ severity: "error", code: "CLI_ARGUMENT_ERROR", path: "arguments", message: argumentError }])));
    return 2;
  }
  try {
    const report = validateCourse(await loadCourseData(directory));
    console.log(format(report));
    return report.ok ? 0 : 1;
  } catch (error: unknown) {
    const report = error instanceof CourseDataLoadError ? error.report : createReport([{ severity: "error", code: "CHECKER_ERROR", path: "$", message: error instanceof Error ? error.message : "Unexpected checker error." }]);
    console.log(format(report));
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = await main();
}
