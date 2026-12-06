// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "vitest/config";

export default defineConfig({
  esbuild: { jsx: "automatic" },
  test: { include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"] },
});
