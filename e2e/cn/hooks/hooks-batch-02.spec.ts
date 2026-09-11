import { test, expect } from "@playwright/test";

const HOOKS: [string, string][] = [
  ["use-click-outside", "useOnClickOutside"],
  ["use-event-listener", "useEventListener"],
  ["use-event-callback", "useEventCallback"],
  ["use-key-press", "useKeyPress"],
  ["use-konami-code", "useKonamiCode"],
  ["use-in-view", "useInView"],
  ["use-measure", "useMeasure"],
  ["use-mouse", "useMouse"],
  ["use-window-scroll-position", "useWindowScrollPosition"],
  ["use-drop-zone", "useDropZone"],
  ["use-auto-scroll", "useAutoScroll"],
];

test.describe("Hooks (CN) — batch 02 (DOM / eventos)", () => {
  for (const [slug, title] of HOOKS) {
    test(`${slug} renderiza a demo sem crash nem erro de console`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      await page.goto(`/pt/cn/hooks/${slug}`);
      await page.waitForLoadState("domcontentloaded");
      await expect(page.locator("main").first()).toBeVisible({ timeout: 60_000 });
      await expect(page.getByRole("heading", { name: title, level: 1 })).toBeVisible();
      await expect(page.getByText("Demo coming soon")).toHaveCount(0);
      expect(errors.filter((e) => !e.includes("favicon"))).toHaveLength(0);
    });
  }
});
