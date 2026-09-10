import { test, expect } from "@playwright/test";

const URL = "/pt/cn/display/world-map";

test.describe("WorldMap (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.getByRole("heading", { name: "World Map", level: 1 })).toBeVisible();
    await expect(page.getByAltText("Mapa-múndi pontilhado").first()).toBeVisible();
  });

  test("sem erros de console", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(URL);
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });
    expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
  });
});
