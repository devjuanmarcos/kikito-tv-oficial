import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/shooting-stars";

test.describe("ShootingStars (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    const main = page.locator("main").first();
    await expect(main).toBeVisible();
    // svg absolute inset-0 do meteoro (não o ícone de tema no header) -- escopar pra main
    await expect(main.locator("svg").last()).toBeAttached();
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
