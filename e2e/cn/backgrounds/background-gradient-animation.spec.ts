import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/background-gradient-animation";

test.describe("BackgroundGradientAnimation (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash e nao vaza CSS var pro body (achado real corrigido)", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    await expect(page.getByText("Kikito CN").first()).toBeVisible();
    // origem gravava as CSS vars via document.body.style.setProperty (mutacao global) --
    // corrigido pra escopar no proprio container, entao o body NUNCA deve ter a var
    const bodyHasVar = await page.evaluate(() => document.body.style.getPropertyValue("--ks-gba-first") !== "");
    expect(bodyHasVar).toBe(false);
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
