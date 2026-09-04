import { test, expect } from "@playwright/test";

const URL = "/pt/cn/backgrounds/webcam-pixel-grid";

test.describe("WebcamPixelGrid (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash (mesmo sem permissao de camera)", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main").first()).toBeVisible();
    // canvas fica 0x0/opacity-0 até o stream carregar -- aqui nunca carrega (ver nota
    // no componente: kikito.tv envia Permissions-Policy: camera=() sitewide), então
    // só confirmamos que o elemento existe no DOM, não que está visivelmente pintado
    await expect(page.locator("canvas").first()).toBeAttached();
  });

  test("sem erros de console (fora a violação de Permissions-Policy, esperada neste site)", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
    const unexpected = errors.filter((e) => !e.includes("favicon") && !e.includes("Permissions policy violation"));
    expect(unexpected).toHaveLength(0);
  });
});
