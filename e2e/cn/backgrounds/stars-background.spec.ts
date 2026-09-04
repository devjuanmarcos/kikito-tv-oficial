import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/stars-background";

test.describe("StarsBackground (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    await expect(page.locator("canvas").first()).toBeVisible();
  });

  test("sem erros de console", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
    // CSP report-only de frame-ancestors pro google.com: ruído sitewide não relacionado a
    // este componente (achado em rodada de verificação, intermitente, mesma categoria do
    // filtro de favicon já existente)
    const unexpected = errors.filter((e) => !e.includes("favicon") && !e.includes("frame-ancestors"));
    expect(unexpected).toHaveLength(0);
  });
});
