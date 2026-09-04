import { test, expect } from "@playwright/test";

const URL = "/pt/cn/display/macbook-scroll";

test.describe("MacbookScroll (CN)", () => {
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

  test("imagem da tela e badge da base renderizam", async ({ page }) => {
    // alt="" de propósito (imagem decorativa dentro do mockup) -- getByRole("img") não pega
    // elementos com alt vazio (viram role=presentation), então localizar via seletor CSS mesmo.
    const frame = page.locator("text=role a página pra ver a tampa abrir").locator("..");
    await expect(frame.locator("img[src^='data:image/svg']")).toHaveCount(1);
    await expect(frame.getByText("kikito.tv")).toBeVisible();
  });

  test("achado real: tampa gira de verdade conforme o scroll (rotateX muda)", async ({ page }) => {
    const frame = page.locator("text=role a página pra ver a tampa abrir").locator("..");
    const lidScreen = frame.locator("img").locator("..");

    const transformBefore = await lidScreen.evaluate((el) => getComputedStyle(el).transform);
    await frame.scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(300);
    const transformAfter = await lidScreen.evaluate((el) => getComputedStyle(el).transform);

    expect(transformAfter).not.toBe(transformBefore);
  });
});
