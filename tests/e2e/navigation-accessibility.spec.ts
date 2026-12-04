import { expect, test } from "@playwright/test";

test("A keyboard visitor skips the navigation and reaches the content", async ({
  page,
}) => {
  await test.step("Open /", async () => {
    await page.goto("/");
  });

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("A mobile visitor dismisses the menu, reopens it, and visits About me", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await test.step("Open /", async () => {
    await page.goto("/");
  });

  const toggle = page.getByRole("button", { name: "Main navigation" });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");

  const about = page.getByRole("link", { name: "About me" });
  await expect(about).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(about).toBeHidden();

  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("A keyboard visitor reaches every menu link on a short screen and leaves the menu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 220 });
  await test.step("Open /", async () => {
    await page.goto("/");
  });

  const toggle = page.getByRole("button", { name: "Main navigation" });
  await toggle.press("Enter");

  for (const name of ["About me", "Blog", "Portfolio", "GitHub"]) {
    await page.keyboard.press("Tab");
    const link = page
      .getByRole("navigation", { name: "Main" })
      .getByRole("link", { name });
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport();
  }

  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: /Show next catchphrase/ }),
  ).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("A visitor changes theme, widens the window, and keeps the choice after reloading", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await test.step("Open /", async () => {
    await page.goto("/");
  });

  const automatic = page.getByRole("button", {
    name: "Theme: system. Switch to light.",
  });
  await automatic.click();
  const light = page.getByRole("button", {
    name: "Theme: light. Switch to dark.",
  });
  await expect(light).toBeFocused();

  await page.setViewportSize({ width: 1024, height: 768 });
  await expect(light).toBeFocused();
  await light.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(
    page.getByRole("button", { name: "Theme: dark. Switch to system." }),
  ).toBeVisible();
});

test("A reader opens a blog post and returns to the same link with Back", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await test.step("Open /blog", async () => {
    await page.goto("/blog");
  });
  const article = page.getByRole("link", {
    name: "Overview of fuzz testing software",
  });
  await expect(article).toBeVisible();
  await article.scrollIntoViewIfNeeded();
  await article.press("Enter");
  await expect(page).toHaveURL(/\/post\/overview-of-fuzz-testing-software$/);
  await expect(page.getByRole("main")).toBeFocused();

  await test.step("Go back and resume reading at the original article link", async () => {
    await page.goBack();
    await expect(article).toBeFocused();
    await expect(article).toBeInViewport();
  });
});

test("A visitor with blocked storage can still switch from the system theme", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get: () => {
        throw new DOMException("Storage denied", "SecurityError");
      },
    });
  });
  await test.step("Open /", async () => {
    await page.goto("/");
  });
  await expect(page.locator("html")).toHaveClass("dark");
  await page
    .getByRole("button", { name: "Theme: system. Switch to light." })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
