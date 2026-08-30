import { defineConfig, devices } from "@playwright/test";

/**
 * E2E config.
 *
 * Uses the locally installed Google Chrome (`channel: "chrome"`) rather than
 * downloading Playwright's own browser bundle, so `npm test` works without a
 * ~150MB install step.
 *
 * `webServer` builds and serves the production app, so tests run against the
 * same output that gets deployed — not the dev server.
 */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : [["list"]],

  use: {
    baseURL: "http://localhost:4318",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel: "chrome" } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],

  webServer: {
    command: "npm run build && npx next start -p 4318",
    url: "http://localhost:4318",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
