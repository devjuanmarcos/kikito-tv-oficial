import { test, expect } from "@playwright/test";

const URL = "/pt/cn/chat/attachment";

test.describe("Attachment (CN)", () => {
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

  test("estado uploading mostra spinner em vez do icone", async ({ page }) => {
    // "Enviando…" (AttachmentDescription) nao tem shimmer, e um texto plano direto -- ancorar nele
    // em vez do titulo (que fica dentro de spans extras de shimmer) da a distancia certa ate o card.
    const uploading = page.getByText("Enviando…").locator("../..");
    await expect(uploading.getByRole("status")).toBeVisible();
  });

  test("estado error mostra icone de erro e acao de retry", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Tentar de novo" })).toBeVisible();
  });

  test("acao de remover funciona (aria-label presente e clicavel)", async ({ page }) => {
    const remove = page.getByRole("button", { name: "Remover sales-dashboard.pdf" });
    await expect(remove).toBeVisible();
    await remove.click();
  });

  test("group renderiza 4 anexos em scroll horizontal", async ({ page }) => {
    await expect(page.getByText("foto-1.jpg")).toBeVisible();
    await expect(page.getByText("foto-4.jpg")).toBeVisible();
  });
});
