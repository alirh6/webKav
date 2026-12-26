import type { ValidationIssue, ValidationReport } from "./model.js";

export function createReport(issues: ValidationIssue[]): ValidationReport {
  const compare = (a: string, b: string): number => a < b ? -1 : a > b ? 1 : 0;
  const sorted = [...issues].sort((a, b) => compare(a.path, b.path) || compare(a.code, b.code) || compare(a.severity, b.severity) || compare(a.message, b.message));
  const errors = sorted.filter((item) => item.severity === "error").length;
  const warnings = sorted.length - errors;
  return { ok: errors === 0, issues: sorted, counts: { errors, warnings } };
}

export function formatReport(report: ValidationReport): string {
  const lines = [
    `Course Checker: ${report.ok ? "PASS" : "FAIL"}`,
    `errors=${report.counts.errors} warnings=${report.counts.warnings}`,
  ];

  for (const item of report.issues) {
    lines.push(`[${item.severity.toUpperCase()}] ${item.code} ${item.path}: ${item.message}`);
  }

  if (report.ok && report.issues.length === 0) {
    lines.push("Structural checks completed; scientific depth and mastery were not evaluated.");
  }

  return lines.join("\n");
}

export function formatJsonReport(report: ValidationReport): string {
  return JSON.stringify(report, null, 2);
}
