import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.fixture.ts", "src/**/*.data.ts"],
      reporter: ["text-summary", "lcov"],
      thresholds: { lines: 56, branches: 47, functions: 58, statements: 57 },
    },
  },
});
