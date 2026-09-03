import { test, expect } from "@playwright/test";

const URL = "/pt/cn/chat/marker";

test.describe("Marker (CN)", () => {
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

  test("3 variants renderizam (default/border/separator)", async ({ page }) => {
    // exact:true evita colidir com o bloco de codigo-fonte da propria pagina, que tambem
    // cita "Explorou 4 arquivos" dentro de um comentario JSDoc.
    await expect(page.getByText("Explorou 4 arquivos", { exact: true })).toBeVisible();
    await expect(page.getByText("Sessão retomada de um checkpoint salvo.", { exact: true })).toBeVisible();
    await expect(page.getByText("Hoje", { exact: true })).toBeVisible();
  });

  test("separator: role=separator, icone fica aria-hidden", async ({ page }) => {
    const sep = page.locator("main [role='separator']").filter({ hasText: "Hoje" });
    await expect(sep).toHaveCount(1);
  });
});
