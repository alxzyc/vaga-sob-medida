import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("unconfigured installation is honest, responsive, accessible and supports themes", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveURL(/configuracao$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Vamos preparar seu espaço.",
  );
  await expect(page).toHaveTitle("vagasobmedida");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  const light = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(light.violations).toEqual([]);
  if (info.project.name === "mobile")
    await page.getByRole("button", { name: "Abrir menu" }).click();
  await page.getByRole("button", { name: "Alternar tema" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  if (info.project.name === "mobile")
    await page
      .getByRole("button", { name: "Fechar menu", exact: true })
      .first()
      .click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  const dark = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(dark.violations).toEqual([]);
  expect(errors).toEqual([]);
  await page.screenshot({
    path: `test-results/foundation-${info.project.name}.png`,
    fullPage: true,
  });
});
test("unknown paths provide a way back", async ({ page }) => {
  await page.goto("/nao-existe");
  await expect(page.getByRole("heading")).toHaveText("Página não encontrada");
  await page.getByRole("link", { name: "Ir para o início" }).click();
  await expect(page).toHaveURL(/configuracao$/);
});
