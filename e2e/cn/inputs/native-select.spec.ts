import { test, expect } from "@playwright/test";

const URL = "/pt/cn/inputs/native-select";

test.describe("NativeSelect (CN)", () => {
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

  test("e um <select> nativo de verdade e selectOption funciona", async ({ page }) => {
    const select = page.locator("main select").first();
    await expect(select).toHaveJSProperty("tagName", "SELECT");
    await select.selectOption("banana");
    await expect(select).toHaveValue("banana");
  });

  test("optgroup: renderiza <optgroup> com opcoes aninhadas", async ({ page }) => {
    // label do <optgroup> vem do atributo `label`, nao de child text node — hasText nao casa aqui.
    const group = page.locator("main optgroup[label='Frutas']");
    await expect(group).toHaveCount(1);
    await expect(group.locator("option")).toHaveCount(3);
  });

  test("disabled: select desabilitado nao aceita interacao", async ({ page }) => {
    const selects = page.locator("main select");
    const count = await selects.count();
    let foundDisabled = false;
    for (let i = 0; i < count; i++) {
      if (await selects.nth(i).isDisabled()) {
        foundDisabled = true;
        break;
      }
    }
    expect(foundDisabled).toBe(true);
  });
});
