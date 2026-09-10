import path from "path";

import { defineConfig, devices } from "@playwright/test";
import { config } from "dotenv";

// Lê credenciais de teste de .env.test.local (gitignored)
config({ path: path.resolve(process.cwd(), ".env.test.local") });

// baseURL E webServer.url saem do mesmo lugar: por padrão a :3000 do playwright,
// mas quando outro projeto Next ocupa a :3000/:3001 (BIOMOB, KEENER…), suba o
// Kikito noutra porta e rode com `PLAYWRIGHT_BASE_URL=http://localhost:3005`.
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "on-first-retry",
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
  },
  projects: [
    {
      name: "chromium-desktop",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox-desktop",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 5"] },
    },
  ],
  webServer: {
    command: "pnpm dev",
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
