import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4173/gh-actions/";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.e2e.ts",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: url,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "bun run build && bun run preview --port 4173",
    url,
    env: { BASE_PATH: "/gh-actions/" },
    reuseExistingServer: false,
  },
});
