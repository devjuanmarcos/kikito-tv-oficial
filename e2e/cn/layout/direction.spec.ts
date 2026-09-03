import { test, expect } from "@playwright/test";

const URL = "/pt/cn/layout/direction";

test.describe("Direction (CN)", () => {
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

  test("alternar pra RTL muda useDirection() e o atributo dir real no DOM", async ({ page }) => {
    // getByRole("strong") sozinho pega só a leitura AO VIVO do demo (nao o bloco de codigo-fonte
    // da pagina, que tambem mostra os literais "ltr"/"rtl" como texto).
    const liveValue = page.getByRole("strong");
    await expect(liveValue).toHaveText('"ltr"');

    await page.getByRole("button", { name: "RTL" }).click();
    await expect(liveValue).toHaveText('"rtl"');

    const dirDiv = page.locator("div[dir='rtl']");
    await expect(dirDiv).toHaveCount(1);
  });
});
