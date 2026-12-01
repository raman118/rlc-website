import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("homepage and guide meet automated WCAG 2.2 AA checks", async ({
  page,
}) => {
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({ json: [] }),
  );
  for (const path of [
    "/",
    "/docs/",
    "/docs/installation/",
    "/docs/usage/",
    "/docs/troubleshooting/",
    "/docs/development/",
  ]) {
    await page.goto(path);
    await page.evaluate(() =>
      document
        .querySelectorAll("[data-reveal]")
        .forEach((e) => e.classList.add("visible")),
    );
    await page.waitForTimeout(900);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(result.violations).toEqual([]);
  }
});
test("reduced motion preference keeps content visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#features .section-heading")).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(page.locator("#performance")).toHaveCSS("opacity", "1");
});
