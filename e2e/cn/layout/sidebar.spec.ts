import { test, expect } from "@playwright/test";

const URL = "/pt/cn/layout/sidebar";

test.describe("Sidebar (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    // "main" sozinho e ambiguo aqui: a demo do Sidebar renderiza seu PROPRIO <main>
    // (SidebarInset) aninhado dentro do <main> da propria pagina de docs.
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

  test("clicar num item de menu marca ele como ativo e atualiza o header", async ({ page }) => {
    const projetos = page.getByRole("button", { name: "Projetos" });
    await projetos.click();
    await expect(projetos).toHaveAttribute("data-active", "true");
    await expect(page.getByText("projetos", { exact: true })).toBeVisible();
  });

  test("trigger colapsa a sidebar pra rail de icone (data-state muda)", async ({ page }) => {
    const sidebarRoot = page.locator("[data-side='left']");
    const trigger = page.getByRole("button", { name: "Alternar sidebar" }).first();
    await expect(sidebarRoot).toHaveAttribute("data-state", "expanded");
    await trigger.click();
    await expect(sidebarRoot).toHaveAttribute("data-state", "collapsed");
  });

  test("submenu de Configuracoes renderiza os sub-itens", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Perfil" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Equipe" })).toBeVisible();
  });

  test("badge numerico aparece no item Projetos", async ({ page }) => {
    await expect(page.getByText("12", { exact: true })).toBeVisible();
  });
});
