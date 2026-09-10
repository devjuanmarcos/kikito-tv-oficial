import { test, expect } from "@playwright/test";

const HOOKS: [string, string][] = [
  ["use-battery", "useBattery"],
  ["use-bluetooth", "useBluetooth"],
  ["use-geolocation", "useGeolocation"],
  ["use-network-status", "useNetworkStatus"],
  ["use-online-status", "useOnlineStatus"],
  ["use-memory", "useMemory"],
  ["use-video", "useVideo"],
  ["use-speech-synthesis", "useSpeechSynthesis"],
];

test.describe("Hooks (CN) — batch 01 (APIs do browser)", () => {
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
      expect(
        errors.filter((e) => !e.includes("favicon") && !e.includes("net::ERR") && !e.toLowerCase().includes("media"))
      ).toHaveLength(0);
    });
  }
});
