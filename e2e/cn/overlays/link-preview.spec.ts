import { test, expect } from "@playwright/test";

const URL = "/pt/cn/overlays/link-preview";

test.describe("LinkPreview (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash e mostra o card ao passar o mouse", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    const link = page.getByRole("link", { name: "Aceternity UI" });
    await expect(link).toBeVisible();
    await link.hover();
    await page.waitForTimeout(300);
    await expect(page.getByRole("tooltip")).toBeVisible();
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
