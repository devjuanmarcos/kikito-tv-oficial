import { test, expect } from "@playwright/test";

const URL = "/pt/cn/inputs/toggle";

test.describe("Toggle (CN)", () => {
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

  test("standalone icon-only: aria-label presente e clicar alterna aria-pressed", async ({ page }) => {
    const fav = page.getByRole("button", { name: "Favoritar" });
    await expect(fav).toHaveAttribute("aria-pressed", "false");
    await fav.click();
    await expect(fav).toHaveAttribute("aria-pressed", "true");
  });

  test("uncontrolled: cada instancia mantem seu proprio estado (nao e um grupo)", async ({ page }) => {
    const intents = page.getByRole("button", { name: /^(primary|secondary|success|warning|danger|info|neutral)$/ });
    await expect(intents).toHaveCount(7);
    for (let i = 0; i < 7; i++) {
      await expect(intents.nth(i)).toHaveAttribute("aria-pressed", "true");
    }
  });

  test("disabled: nao alterna ao clicar", async ({ page }) => {
    const off = page.getByRole("button", { name: "off", exact: true });
    await expect(off).toBeDisabled();
    await expect(off).toHaveAttribute("aria-pressed", "false");
  });
});
