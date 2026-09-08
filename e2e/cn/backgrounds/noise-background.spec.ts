import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/noise-background";

test.describe("NoiseBackground (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash e ruido e self-contained (sem asset externo)", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    await expect(page.getByText("Kikito CN").first()).toBeVisible();
    // achado real: origem hotlinkava assets.aceternity.com/noise.webp -- corrigido pra
    // data URI local (feTurbulence); nenhuma request pra esse host deve existir
    const requests = await page.evaluate(() => performance.getEntriesByType("resource").map((r) => r.name));
    expect(requests.some((u) => u.includes("aceternity.com"))).toBe(false);
  });

  test("sem erros de console", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
    expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
  });
});
