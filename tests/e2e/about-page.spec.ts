import { expect, test } from "@playwright/test";

test("A visitor opens About me and reads about Michal and his education", async ({
  page,
}) => {
  await test.step("Open /about", async () => {
    await page.goto("/about");
  });

  await expect(page).toHaveTitle(/About me \| Majer/);
  await expect(
    page.getByRole("heading", { name: "Very much a computer person." }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Education" }).getByRole("link"),
  ).toHaveCount(0);
  await expect(
    page.getByText("I build web apps and care about how they're put together."),
  ).toBeVisible();
  await expect(page.locator("strong")).toContainText([
    "React",
    "Angular",
    "Rust",
    "Zig",
    "TypeScript",
  ]);
  await expect(page.getByText("Show copied source")).toHaveCount(0);
});

test.describe("about page without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("A reader without JavaScript can still read the highlighted technologies", async ({
    page,
  }) => {
    await test.step("Open /about", async () => {
      await page.goto("/about");
    });

    await expect(
      page.getByRole("heading", { name: "Very much a computer person." }),
    ).toBeVisible();
    await expect(page.locator("strong", { hasText: "Zig" })).toBeVisible();
    await expect(
      page.locator("strong", { hasText: "TypeScript" }),
    ).toBeVisible();
  });

  test("A reader follows an education permalink and finds the heading below the header", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 420 });
    await test.step("Open /about#education", async () => {
      await page.goto("/about#education");
    });

    const education = page.getByRole("heading", { name: "Education" });
    await expect(education).toHaveAttribute("id", "education");
    await expect(education).toBeInViewport();
    const headingTop = await education.evaluate(
      (heading) => heading.getBoundingClientRect().top,
    );
    const headerBottom = await page
      .getByRole("banner")
      .evaluate((banner) => banner.getBoundingClientRect().bottom);
    expect(headingTop).toBeGreaterThanOrEqual(headerBottom);
  });
});

test("A visitor opens About me without waiting for MDX compilation", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => {
    const loadingMessages: string[] = [];
    Object.assign(window, { loadingMessages });
    new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.textContent?.includes("Loading…"))
            loadingMessages.push(node.textContent);
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  });
  await page.getByRole("link", { name: "About me", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Education" })).toBeVisible();
  expect(
    await page.evaluate(() => Reflect.get(window, "loadingMessages")),
  ).toEqual([]);
});
