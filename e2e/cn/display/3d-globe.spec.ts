import { test, expect } from "@playwright/test";

const URL = "/pt/cn/display/3d-globe";

test.describe("3D Globe (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.getByRole("heading", { name: "3D Globe", level: 1 })).toBeVisible();
  });

  test("sem erros de console", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(URL);
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });
    // textura de exemplo vem de unpkg + avatares de i.pravatar — ignora falha de rede desses hosts
    const relevant = errors.filter(
      (e) =>
        !e.includes("favicon") &&
        !e.includes("WebGL") &&
        !e.includes("unpkg.com") &&
        !e.includes("pravatar") &&
        !e.toLowerCase().includes("failed to load resource")
    );
    expect(relevant).toHaveLength(0);
  });

  test("o canvas do R3F monta", async ({ page }) => {
    await expect(page.locator("main canvas").first()).toBeVisible({ timeout: 15_000 });
  });
});
