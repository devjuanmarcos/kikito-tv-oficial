import { test, expect } from "@playwright/test";

const URL = "/pt/cn/charts/radar-chart";

test.describe("RadarChart", () => {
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

  test("acessível via role=img com aria-label descrevendo as séries", async ({ page }) => {
    // ECharts (SVGRenderer): o role=img + aria-label ficam no <div> container do
    // EChartsContainer, não num <svg> hand-rolled; o <svg> gerado é filho sem role.
    const chart = page.getByRole("img", { name: /Radar chart: Hero A, Hero B/ });
    await expect(chart.first()).toBeVisible();
    await expect(chart.first().locator("svg")).toBeVisible();
  });

  test("legenda mostra os labels das séries", async ({ page }) => {
    const frame = page.locator("text=Radar Chart — multi-series spider chart").locator("..");
    await expect(frame.getByText("Hero A")).toBeVisible();
    await expect(frame.getByText("Hero B")).toBeVisible();
  });
});
