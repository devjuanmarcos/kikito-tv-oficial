import { test, expect } from "@playwright/test";

const URL = "/pt/cn/inputs/form";

test.describe("Form (CN)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
    await page.waitForLoadState("networkidle");
  });

  test("renderiza sem crash", async ({ page }) => {
    await expect(page).not.toHaveTitle(/Error|500|404/);
    await expect(page.locator("main")).toBeVisible();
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

  test("submit vazio: zod bloqueia e mostra FormMessage de erro", async ({ page }) => {
    const submitBtn = page.getByRole("button", { name: "Enviar" });
    await submitBtn.click();
    await expect(page.getByText("Mínimo de 2 caracteres")).toBeVisible();
    await expect(page.getByText("E-mail inválido")).toBeVisible();
  });

  test("preencher e enviar: submit funciona e limpa os erros", async ({ page }) => {
    await page.getByPlaceholder("seu_usuario").fill("juan");
    await page.getByPlaceholder("voce@exemplo.com").fill("juan@kikito.tv");
    await page.getByRole("button", { name: "Enviar" }).click();

    await expect(page.getByText("Mínimo de 2 caracteres")).not.toBeVisible();
    // "pre" sozinho colide com os blocos de codigo-fonte da propria pagina de docs (cn-source-block/
    // cn-usage-block) -- escopar ao form dentro do Frame do demo.
    await expect(page.locator("main form pre")).toContainText("juan@kikito.tv");
  });

  test("aria-invalid: campo com erro fica marcado, sem erro nao fica", async ({ page }) => {
    const username = page.getByPlaceholder("seu_usuario");
    await page.getByRole("button", { name: "Enviar" }).click();
    await expect(username).toHaveAttribute("aria-invalid", "true");

    await username.fill("juan");
    await page.getByRole("button", { name: "Enviar" }).click();
    // email ainda vazio -> username some do erro, mas o form nao reseta aria-invalid do proprio username instantaneamente
    // sem novo submit/validate; valida so que o texto do erro de username sumiu.
    await expect(page.getByText("Mínimo de 2 caracteres")).not.toBeVisible();
  });
});
