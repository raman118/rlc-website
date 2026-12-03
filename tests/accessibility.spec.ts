import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { docs } from "../src/data/project";

for (const colorScheme of ["light", "dark"] as const) {
  test(`homepage and documentation meet automated WCAG 2.2 AA checks in ${colorScheme}`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.route("https://api.github.com/**", (route) =>
      route.fulfill({ json: [] }),
    );
    for (const path of [
      "/",
      "/docs/",
      ...docs.map(({ slug }) => `/docs/${slug}/`),
    ]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(result.violations, path).toEqual([]);
    }
  });
}

test("reduced motion and solid surfaces preserve usable content", async ({
  page,
}) => {
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-reduced-motion", value: "reduce" },
      { name: "prefers-reduced-transparency", value: "reduce" },
    ],
  });
  await page.goto("/");
  await expect(page.locator(".hero-actions")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".site-header")).toHaveCSS(
    "backdrop-filter",
    "none",
  );

  await session.send("Emulation.setEmulatedMedia", { features: [] });
  const toggle = page.getByRole("button", { name: "Solid surfaces" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".site-header")).toHaveCSS(
    "backdrop-filter",
    "none",
  );
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
});
