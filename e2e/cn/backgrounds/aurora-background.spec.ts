import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/aurora-background";

test.describe("AuroraBackground (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash e respeita altura via className (achado real corrigido)", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    await expect(page.getByText("Construído com Kikito CN")).toBeVisible();
    // .transition-bg é a raiz do próprio AuroraBackground -- altura vem do
    // className="h-64" (16rem = 256px) do demo, nunca 100vh -- confirma que
    // o h-[100vh] hardcoded da origem foi removido de verdade
    const box = await page.locator(".transition-bg").first().boundingBox();
    expect(box?.height ?? 0).toBeLessThan(400);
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
