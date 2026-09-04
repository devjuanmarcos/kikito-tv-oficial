import { test, expect } from "@playwright/test";

const URL = "/pt/cn/overlays/expandable-card";

test.describe("ExpandableCardList (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash e expande ao clicar", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    const main = page.locator("main").first();
    await expect(main).toBeVisible();
    await main.getByText("Design System", { exact: true }).click();
    await expect(page.getByText("Mais de 250 componentes", { exact: false })).toBeVisible();
    await page.keyboard.press("Escape");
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
