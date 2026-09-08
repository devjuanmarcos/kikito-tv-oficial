import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/background-beams-with-collision";

test.describe("BackgroundBeamsWithCollision (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    await expect(page.getByText("Construído com Kikito CN")).toBeVisible();
  });

  test("sem erros de console", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
    // deixa alguns ciclos de colisão/RAF rodarem antes de checar erros
    await page.waitForTimeout(3000);
    expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
  });
});
