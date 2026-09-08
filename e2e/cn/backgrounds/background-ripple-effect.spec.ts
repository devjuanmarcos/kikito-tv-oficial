import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/background-ripple-effect";

test.describe("BackgroundRippleEffect (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash e ondula ao clicar numa celula", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    const cell = page.locator(".cell").first();
    await expect(cell).toBeVisible();
    await cell.click();
    await expect(page.locator(".cell.animate-cell-ripple").first()).toBeVisible();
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
