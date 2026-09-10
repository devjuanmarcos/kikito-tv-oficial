import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/canvas-reveal-effect";

test.describe("Canvas Reveal Effect (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.getByRole("heading", { name: "Canvas Reveal Effect", level: 1 })).toBeVisible();
  });

  test("sem erros de console", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(URL);
    await page.waitForLoadState("domcontentloaded");
    await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });
    expect(errors.filter((e) => !e.includes("favicon") && !e.includes("WebGL"))).toHaveLength(0);
  });

  test("o canvas do R3F monta", async ({ page }) => {
    await expect(page.locator("main canvas").first()).toBeVisible({ timeout: 15_000 });
  });
});
