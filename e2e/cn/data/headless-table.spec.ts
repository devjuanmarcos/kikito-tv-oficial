import { test, expect } from "@playwright/test";

const URL = "/pt/cn/data/headless-table";

test.describe("HeadlessTable (CN)", () => {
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

  test("clicar no header 'Cliente' ordena de verdade (aria-sort muda)", async ({ page }) => {
    const header = page.getByRole("columnheader", { name: "Cliente" });
    await expect(header).toHaveAttribute("aria-sort", "none");
    await header.click();
    await expect(header).toHaveAttribute("aria-sort", "ascending");
    await header.click();
    await expect(header).toHaveAttribute("aria-sort", "descending");
  });

  test("selecionar uma linha mostra a action bar com contagem", async ({ page }) => {
    // o <input> real fica sr-only (a caixa visivel e um <span> irmao sobreposto) -- clique
    // "de verdade" (sem force) esbarra no span. force:true simula o clique que o navegador
    // encaminha via <label> nativo, mesmo comportamento do usuario real.
    const rowCheckbox = page.getByRole("checkbox", { name: /Selecionar INV-/ }).first();
    await rowCheckbox.click({ force: true });
    await expect(page.getByText("1 selected")).toBeVisible();
    await expect(page.getByRole("button", { name: "Exportar 1" })).toBeVisible();
  });

  test("select-all marca todas as linhas da pagina", async ({ page }) => {
    const selectAll = page.getByRole("checkbox", { name: "Selecionar tudo" });
    await selectAll.click({ force: true });
    const rowCheckboxes = page.getByRole("checkbox", { name: /Selecionar INV-/ });
    const count = await rowCheckboxes.count();
    for (let i = 0; i < count; i++) {
      await expect(rowCheckboxes.nth(i)).toBeChecked();
    }
  });

  test("dropdown de visibilidade de coluna esconde a coluna Valor", async ({ page }) => {
    await expect(page.getByRole("columnheader", { name: "Valor" })).toBeVisible();
    await page.getByRole("button", { name: "View" }).click();
    await page.getByRole("menuitemcheckbox", { name: "Valor" }).click();
    await expect(page.getByRole("columnheader", { name: "Valor" })).toHaveCount(0);
  });
});
