import { test, expect } from "@playwright/test";

const URL = "/pt/cn/chat/bubble";

test.describe("Bubble (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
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

  test("7 variants renderizam", async ({ page }) => {
    for (const v of ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"]) {
      await expect(page.getByText(v, { exact: true }).first()).toBeVisible();
    }
  });

  test("align=end fica alinhada a direita (margin-inline-start:auto)", async ({ page }) => {
    const bubble = page.getByText("Preciso de ajuda com o deploy.").locator("..");
    const marginLeft = await bubble.evaluate((el) => getComputedStyle(el).marginLeft);
    expect(parseFloat(marginLeft)).toBeGreaterThan(0);
  });

  test("reactions aparecem sobre a bolha", async ({ page }) => {
    await expect(page.getByText("👍")).toBeVisible();
    await expect(page.getByText("🔥")).toBeVisible();
  });
});
