import { realpathSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = realpathSync(path.dirname(fileURLToPath(import.meta.url)));

export default defineConfig({
  root,
  test: {
    // Release archives under artifacts/ may contain older copies of these tests.
    // Run only the current repository's suite so counts and results stay accurate.
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
