import { test, expect } from "@playwright/test";
import { docs } from "../src/data/project";

test("keyboard search can find a topic, clear the query and open its heading", async ({
  page,
}) => {
  await page.goto("/docs/");
  const search = page.getByRole("searchbox", { name: "Find a guide or topic" });
  await search.fill("keyboard shortcuts");
  await expect(page.getByRole("status")).toHaveText("1 matching topic");
  const topic = page
    .locator("#doc-results")
    .getByRole("link", { name: "Keyboard shortcuts", exact: true });
  await expect(topic).toBeVisible();

  await search.fill("not a real RLC topic");
  await expect(page.getByRole("status")).toContainText("No topics match");
  await expect(topic).toBeHidden();
  await page
    .getByRole("button", { name: "Clear documentation search" })
    .click();
  await expect(search).toBeFocused();
  await expect(topic).toBeVisible();

  await search.fill("keyboard shortcuts");
  await topic.press("Enter");
  await expect(page).toHaveURL(/\/docs\/usage\/#shortcuts$/);
  await expect(
    page.getByRole("heading", { name: "Keyboard shortcuts" }),
  ).toBeVisible();
});

test("all guide and homepage links resolve with their fragments", async ({
  page,
  request,
}) => {
  const pages = ["/", "/docs/", ...docs.map(({ slug }) => `/docs/${slug}/`)];
  const expectedIds = new Map<string, string[]>();
  const urls = new Set<string>();
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({ json: [] }),
  );

  for (const path of pages) {
    expect((await page.goto(path))?.status(), path).toBe(200);
    expectedIds.set(
      path,
      await page
        .locator("[id]")
        .evaluateAll((elements) => elements.map((element) => element.id)),
    );
    const hrefs = await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll((elements) =>
        elements.map((element) => (element as HTMLAnchorElement).href),
      );
    hrefs.forEach((href) => urls.add(href));
  }
  for (const href of urls) {
    const { pathname, hash } = new URL(href);
    if (!expectedIds.has(pathname)) {
      expect((await request.get(pathname)).status(), pathname).toBe(200);
    }
    if (hash)
      expect(expectedIds.get(pathname) ?? [], href).toContain(
        decodeURIComponent(hash.slice(1)),
      );
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of pages) expect(sitemap).toContain(`${path}</loc>`);
  expect((await request.get("/robots.txt")).ok()).toBe(true);
});
