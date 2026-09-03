import { test, expect } from "@playwright/test";

const URL = "/pt/novidades";

test.describe("Página de novidades (changelog público)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.getByRole("heading", { name: "O que mudou no Kikito." })).toBeVisible();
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

  test("agrupa por mês e mostra a entrada mais recente primeiro", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Setembro de 2026" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Categoria Chat — 5 componentes para UI de conversa" })
    ).toBeVisible();
  });

  test("filtro por categoria esconde as outras", async ({ page }) => {
    await page.getByRole("button", { name: "🐛 Correção" }).click();
    await expect(page.getByRole("heading", { name: "Radio (variant card) alinhado corretamente" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Toggle — botão de pressed/unpressed isolado" })).toHaveCount(0);
  });

  test("filtro 'Tudo' restaura todas as entradas", async ({ page }) => {
    await page.getByRole("button", { name: "🐛 Correção" }).click();
    await page.getByRole("button", { name: "Tudo" }).click();
    await expect(page.getByRole("heading", { name: "Toggle — botão de pressed/unpressed isolado" })).toBeVisible();
  });

  test("título de entrada com href linka pra página do componente", async ({ page }) => {
    const link = page.getByRole("link", { name: "Sidebar — shell de aplicação completo" });
    await expect(link).toHaveAttribute("href", "/pt/cn/layout/sidebar");
  });

  test("nav do header e footer apontam pra /novidades (link antigo #comunidade removido)", async ({ page }) => {
    await page.goto("/pt");
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("link", { name: "Novidades", exact: true })).toHaveAttribute("href", "/novidades");
    await expect(page.getByRole("link", { name: "Changelog", exact: true })).toHaveAttribute("href", "/novidades");
  });
});
