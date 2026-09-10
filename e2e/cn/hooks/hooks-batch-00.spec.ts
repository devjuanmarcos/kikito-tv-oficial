import { test, expect } from "@playwright/test";

const HOOKS = ["use-copy-to-clipboard", "use-debounce", "use-isomorphic-layout-effect", "use-window-size"] as const;

const TITLE: Record<(typeof HOOKS)[number], string> = {
  "use-copy-to-clipboard": "useCopyToClipboard",
  "use-debounce": "useDebounce",
  "use-isomorphic-layout-effect": "useIsomorphicLayoutEffect",
  "use-window-size": "useWindowSize",
};

test.describe("Hooks (CN) — batch 00", () => {
  for (const hook of HOOKS) {
    test(`${hook} renderiza a demo sem crash nem erro de console`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });

      await page.goto(`/pt/cn/hooks/${hook}`);
      await page.waitForLoadState("domcontentloaded");
      await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });

      await expect(page.getByRole("heading", { name: TITLE[hook], level: 1 })).toBeVisible();
      await expect(page.getByText("Demo coming soon")).toHaveCount(0);
      expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
    });
  }

  test("useDebounce — valor debounced acompanha o input com atraso", async ({ page }) => {
    await page.goto("/pt/cn/hooks/use-debounce");
    await page.waitForLoadState("domcontentloaded");
    const input = page.getByPlaceholder("Digite aqui…");
    await input.fill("kikito");
    await expect(page.getByText("imediato: kikito")).toBeVisible();
    await expect(page.getByText("debounced: kikito")).toBeVisible({ timeout: 5_000 });
  });
});
