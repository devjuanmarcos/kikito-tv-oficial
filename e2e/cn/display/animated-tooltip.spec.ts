import { test, expect } from "@playwright/test";

const URL = "/pt/cn/display/animated-tooltip";

test.describe("AnimatedTooltip (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash e mostra tooltip ao passar o mouse", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    await page.locator("img[alt='Kiko']").hover();
    await expect(page.getByText("Design", { exact: true })).toBeVisible();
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
