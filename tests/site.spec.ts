import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.route(
    "https://api.github.com/repos/raman118/rlc/releases?per_page=20",
    (route) => route.fulfill({ json: [] }),
  );
});
test("complete page, honest releases, healthy assets and responsive layout", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const failed: string[] = [];
  page.on("response", (r) => {
    if (r.status() >= 400 && r.url().startsWith("http://127.0.0.1"))
      failed.push(r.url());
  });
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Your media. In its element." }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "No verified download available yet" }),
  ).toHaveCount(0);
  await page.locator("#downloads").scrollIntoViewIfNeeded();
  await expect(
    page.getByText("No verified download available yet"),
  ).toBeVisible();
  await expect(page.locator(".download-actions a").first()).toHaveAttribute(
    "href",
    "https://github.com/raman118/rlc/releases",
  );
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > innerWidth,
  );
  expect(overflow).toBe(false);
  for (const section of [
    "features",
    "performance",
    "downloads",
    "open-source",
    "documentation",
  ]) {
    await page.locator(`#${section}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
  }
  await page.evaluate(() => {
    document
      .querySelectorAll("[data-reveal]")
      .forEach((e) => e.classList.add("visible"));
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(900);
  await page.screenshot({
    path: `evidence/${testInfo.project.name}-full.png`,
    fullPage: true,
  });
  await page.screenshot({ path: `evidence/${testInfo.project.name}-hero.png` });
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});
test("features, metrics, platform selection, modal, and keyboard controls", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#features").scrollIntoViewIfNeeded();
  await expect(
    page.locator('astro-island[component-url*="FeatureExplorer"]'),
  ).not.toHaveAttribute("ssr", "");
  await page.getByRole("tab", { name: "Subtitles", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Never miss a word." }),
  ).toBeVisible();
  await page.getByRole("tab", { name: "Subtitles", exact: true }).press("End");
  await expect(
    page.getByRole("heading", { name: "Rust at the core." }),
  ).toBeVisible();
  await page.locator("#performance").scrollIntoViewIfNeeded();
  await expect(
    page.locator('astro-island[component-url*="Benchmarks"]'),
  ).not.toHaveAttribute("ssr", "");
  await page.getByRole("button", { name: "CPU", exact: true }).click();
  await expect(page.getByText("31.61")).toBeVisible();
  await page.getByRole("tab", { name: "Windows", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "RLC for Windows" }),
  ).toBeVisible();
  await page.getByRole("tab", { name: "macOS", exact: true }).click();
  await expect(page.getByLabel("Architecture", { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Expand actual RLC interface screenshot" })
    .click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
});
test("all documentation pages render and all local hrefs resolve", async ({
  page,
  request,
}) => {
  for (const path of [
    "/docs/",
    "/docs/installation/",
    "/docs/usage/",
    "/docs/troubleshooting/",
    "/docs/development/",
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
  }
  await page.goto("/");
  const links = await page
    .locator('a[href^="/"]')
    .evaluateAll((nodes) => [
      ...new Set(
        nodes
          .map(
            (n) => (n as HTMLAnchorElement).getAttribute("href")!.split("#")[0],
          )
          .filter(Boolean),
      ),
    ]);
  for (const href of links) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect((await request.get("/robots.txt")).status()).toBe(200);
});
test("live release integration uses only actual matching GitHub assets", async ({
  page,
}) => {
  await page.unroute(
    "https://api.github.com/repos/raman118/rlc/releases?per_page=20",
  );
  const url =
    "https://github.com/raman118/rlc/releases/download/test/rlc-test-linux-x86_64.AppImage";
  await page.route(
    "https://api.github.com/repos/raman118/rlc/releases?per_page=20",
    (route) =>
      route.fulfill({
        json: [
          {
            tag_name: "test fixture",
            html_url: "https://github.com/raman118/rlc/releases/tag/test",
            draft: false,
            prerelease: false,
            assets: [
              {
                name: "rlc-test-linux-x86_64.AppImage",
                browser_download_url: url,
                size: 100,
              },
            ],
          },
        ],
      }),
  );
  await page.goto("/");
  await expect(page.getByRole("status")).toContainText("checked live");
  await page.getByRole("tab", { name: /^Linux/ }).click();
  await expect(
    page.getByRole("link", { name: "Download AppImage" }),
  ).toHaveAttribute("href", url);
  await page.getByRole("tab", { name: "Windows", exact: true }).click();
  await expect(
    page.getByText("No verified download available yet"),
  ).toBeVisible();
});
test("offline API fallback stays useful", async ({ page }) => {
  await page.unroute(
    "https://api.github.com/repos/raman118/rlc/releases?per_page=20",
  );
  await page.route(
    "https://api.github.com/repos/raman118/rlc/releases?per_page=20",
    (route) => route.abort(),
  );
  await page.goto("/");
  await expect(page.getByRole("status")).toContainText(
    "Live check unavailable",
  );
  await expect(
    page.getByText("No verified download available yet"),
  ).toBeVisible();
});
test("mobile navigation opens, navigates, and closes", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile || (page.viewportSize()?.width ?? 0) > 760);
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Open navigation" });
  await menu.click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Features", exact: true })
    .click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).not.toBeVisible();
});
test("useful without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4321/");
  await expect(
    page.getByRole("heading", { name: "Your media. In its element." }),
  ).toBeVisible();
  await expect(
    page.getByText("No verified download available yet"),
  ).toBeVisible();
  await context.close();
});

test("desktop OS detection recommends the matching platform", async ({
  browser,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  const cases = [
    [
      "Windows",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
    ],
    [
      "macOS",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
    ],
    [
      "Linux",
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
    ],
  ];
  for (const [platform, userAgent] of cases) {
    const context = await browser.newContext({ userAgent });
    const page = await context.newPage();
    await page.route("https://api.github.com/**", (route) =>
      route.fulfill({ json: [] }),
    );
    await page.goto("http://127.0.0.1:4321/");
    const tab = page.getByRole("tab", { name: platform, exact: true });
    await expect(tab).toHaveAttribute("aria-description", /Recommended/);
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await context.close();
  }
});

test("copy command provides the exact documented source-build command", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(
    page.locator('astro-island[component-url*="Downloads"]'),
  ).not.toHaveAttribute("ssr", "");
  await page.getByRole("button", { name: "Copy build command" }).click();
  await expect(
    page.getByRole("button", { name: "Copy build command" }),
  ).toContainText("Copied");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "cargo build --locked --release -p rlc --bins",
  );
});

test("small screens preserve page width and readable documentation", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.setViewportSize({ width: 360, height: 800 });
  for (const path of ["/", "/docs/installation/", "/docs/development/"]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});
