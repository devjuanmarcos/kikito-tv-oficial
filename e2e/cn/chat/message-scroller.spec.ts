import { test, expect } from "@playwright/test";

const URL = "/pt/cn/chat/message-scroller";

test.describe("MessageScroller (CN)", () => {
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

  test("botao de pular pro fim NAO aparece quando ja esta no fim (2 mensagens cabem no viewport)", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Ir para o fim da conversa" })).toHaveCount(0);
  });

  test("achado real: adicionar mensagens segue o fim sozinho enquanto o leitor esta la (auto-scroll)", async ({
    page,
  }) => {
    const addBtn = page.getByRole("button", { name: "+ Nova mensagem" });
    for (let i = 0; i < 6; i++) await addBtn.click();

    const viewport = page.getByTestId("message-scroller-demo").locator(".overflow-y-auto");
    const { scrollTop, scrollHeight, clientHeight } = await viewport.evaluate((el) => ({
      scrollTop: el.scrollTop,
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
    }));
    // ainda "no fim" (dentro do threshold) mesmo com a lista tendo crescido bastante
    expect(scrollHeight - scrollTop - clientHeight).toBeLessThan(30);
  });

  test("rolar pra cima para o auto-follow e revela o botao de pular pro fim", async ({ page }) => {
    const addBtn = page.getByRole("button", { name: "+ Nova mensagem" });
    for (let i = 0; i < 8; i++) await addBtn.click();

    const viewport = page.getByTestId("message-scroller-demo").locator(".overflow-y-auto");
    await viewport.evaluate((el) => {
      el.scrollTop = 0;
    });
    await viewport.dispatchEvent("scroll");

    const jumpBtn = page.getByRole("button", { name: "Ir para o fim da conversa" });
    await expect(jumpBtn).toBeVisible();

    // adicionar mais mensagem NAO deveria puxar o leitor de volta pro fim (ele rolou pra cima de proposito)
    const scrollTopBefore = await viewport.evaluate((el) => el.scrollTop);
    await addBtn.click();
    const scrollTopAfter = await viewport.evaluate((el) => el.scrollTop);
    expect(scrollTopAfter).toBe(scrollTopBefore);

    // clicar no botao volta pro fim
    await jumpBtn.click();
    await page.waitForTimeout(400);
    await expect(jumpBtn).toHaveCount(0);
  });
});
