import { appendFileSync } from "node:fs";
import type { Reporter, TestRunEndReason } from "vitest/node";

function failureRow(name: string, message?: string, retries?: number): string {
  const title = name.replaceAll("\n", " ").replaceAll("|", "\\|");
  const error = message?.trim().split("\n", 1)[0].slice(0, 100) || "Unknown error";
  return `| ${title} | ${error.replaceAll("|", "\\|")} | ${retries ?? "—"} |`;
}

function generateMarkdown(rows: string[], reason: TestRunEndReason): string {
  if (reason === "interrupted") {
    return "## ❌ Test run interrupted\n";
  }
  if (rows.length === 0) {
    return reason === "passed" ? "## ✅ All tests passed!\n" : "## ❌ Test run failed\n";
  }

  return [
    `## ❌ Test Failures (${rows.length})`,
    "",
    "| Test | Error | Retries |",
    "|------|-------|:-------:|",
    ...rows,
    "",
  ].join("\n");
}

// Vitest's JSON report omits retry counts and can substitute stack traces for error messages.
export const failureSummaryReporter = {
  onTestRunEnd(modules, unhandledErrors, reason) {
    const rows: string[] = [];
    for (const testModule of modules) {
      for (const test of testModule.children.allTests("failed")) {
        rows.push(
          failureRow(
            test.fullName,
            test.result().errors?.[0]?.message,
            test.diagnostic()?.retryCount
          )
        );
      }

      for (const error of testModule.errors()) {
        rows.push(failureRow(testModule.relativeModuleId, error.message));
      }
      for (const suite of testModule.children.allSuites()) {
        for (const error of suite.errors()) {
          rows.push(failureRow(suite.fullName, error.message));
        }
      }
    }
    for (const error of unhandledErrors) {
      rows.push(failureRow("Unhandled error", error.message));
    }

    const markdown = generateMarkdown(rows, reason);
    console.log(markdown);
    const summaryPath = process.env.GITHUB_STEP_SUMMARY;
    if (summaryPath) {
      appendFileSync(summaryPath, `${markdown}\n`);
    }
  },
} satisfies Reporter;
