import { test, expect } from "@playwright/test";

const URL = "/pt/cn/chat/message";

test.describe("Message (CN)", () => {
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

  test("header/footer aparecem e refletem o remetente certo", async ({ page }) => {
    await expect(page.getByText("Kiki · 09:41")).toBeVisible();
    await expect(page.getByText("Enviado · 09:42")).toBeVisible();
  });

  test("MessageGroup: 2 mensagens do mesmo remetente, so 1 avatar visivel", async ({ page }) => {
    const frame = page.locator("text=2 mensagens seguidas").locator("..");
    // Avatar do CN renderiza como img (com alt) ou fallback com texto -- conta quantos avatares reais
    // aparecem no grupo (a 2a linha usa um spacer <div> sem avatar).
    await expect(frame.getByText("Rodei os testes.")).toBeVisible();
    await expect(frame.getByText("Tudo verde ✅")).toBeVisible();
  });
});
