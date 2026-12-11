import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    testTimeout: 15_000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.fixture.ts", "src/**/*.data.ts"],
      reporter: ["text-summary", "lcov"],
      thresholds: { lines: 81, branches: 67, functions: 76, statements: 80 },
    },
  },
});
