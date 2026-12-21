import { defineConfig } from "vitest/config";
import { failureSummaryReporter } from "./scripts/summarize-test-failures.js";

const CI = Boolean(process.env.CI);
const VITE_CRON_TESTS = Boolean(process.env.VITE_CRON_TESTS);

function getInclude() {
  if (CI && VITE_CRON_TESTS) {
    return ["tests/**/cron/**/*.test.ts"];
  }

  return ["tests/**/*.test.ts"];
}

function getExclude() {
  const base = [".logs/**", "node_modules/**"];
  if (CI && VITE_CRON_TESTS) {
    return base;
  }

  return [...base, "tests/**/cron/**/*.test.ts"];
}

/**
 * These tests perform JSON-RPC calls to external services, which are flaky, so we need to retry them.
 */
function getRetry() {
  return CI ? 10 : 0;
}

function getTimeout() {
  return CI ? 60_000 : 10_000; // 10 seconds normally, 1 minute in CI
}

function getReporters() {
  if (!CI) {
    return ["default"];
  }

  const reporters = ["default", "github-actions", "json"];
  return VITE_CRON_TESTS ? [...reporters, failureSummaryReporter] : reporters;
}

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    environment: "node",
    exclude: getExclude(),
    globalSetup: "./tests/setup.ts",
    globals: true,
    hideSkippedTests: true,
    hookTimeout: getTimeout(),
    include: getInclude(),
    outputFile: CI ? "./test-results.json" : undefined,
    reporters: getReporters(),
    retry: getRetry(),
    testTimeout: getTimeout(),
  },
});
