import { expect, test } from "@playwright/test";

test("A reader opens an article and sees its code samples", async ({
  page,
}) => {
  await test.step("Open /post/test", async () => {
    await page.goto("/post/test");
  });

  await expect(page).toHaveTitle(/Testing article \| Majer/);
  await expect(
    page.getByRole("heading", { name: "Testing article" }),
  ).toBeVisible();

  await expect(page.getByText(/int main\(int argc\) \{\}/)).toBeVisible();
  await expect(page.getByText("mkdir foo")).toBeVisible();
  await expect(page.getByText(/Alt, Tab, cyclenext/)).toBeVisible();
  await expect(page.getByText("Loading code sample...")).toHaveCount(0);
  await expect(page.getByText("Code sample failed to load.")).toHaveCount(0);
});

test("A reader copies code, then gets useful feedback when clipboard access is denied", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await test.step("Open /post/test", async () => {
    await page.goto("/post/test");
  });

  const sample = page.locator(".code-sample").filter({ hasText: "mkdir foo" });
  await sample
    .getByRole("button", { name: "Copy code", exact: true })
    .press("Enter");
  await expect(sample.getByRole("status")).toHaveText(
    "Code copied to clipboard.",
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "mkdir foo",
  );

  await context.clearPermissions();
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      value: () =>
        Promise.reject(new DOMException("Access denied", "NotAllowedError")),
    });
  });
  await sample.getByRole("button", { name: /Copy code again/ }).press("Enter");
  await expect(sample.getByRole("status")).toBeVisible();
  await expect(sample.getByRole("status")).toHaveText(
    "Could not copy. Select the code to copy it manually.",
  );
});

test("A reader retries an unavailable code sample and continues with the keyboard", async ({
  page,
}) => {
  const url = "**/articles/test/shell-example.json";
  await page.route(url, (route) => route.fulfill({ status: 503 }), {
    times: 1,
  });
  await test.step("Open /post/test", async () => {
    await page.goto("/post/test");
  });

  await test.step("Retry the failed sample and read the recovered code", async () => {
    await expect(page.getByText("Code sample failed to load.")).toBeVisible();
    await page
      .getByRole("button", { name: "Retry loading code sample" })
      .press("Enter");
    await expect(page.getByText("mkdir foo")).toBeVisible();
    await expect(page.getByText("Code sample failed to load.")).toHaveCount(0);
  });

  await test.step("Continue into the code sample with Tab", async () => {
    await page.keyboard.press("Tab");
    await expect(
      page.locator("pre.code-wrapper").filter({ hasText: "mkdir foo" }),
    ).toBeFocused();
  });
});

test("A keyboard reader scrolls a long code sample and reaches its copy button", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await test.step("Open /post/test", async () => {
    await page.goto("/post/test");
  });

  const sample = page
    .locator(".code-sample")
    .filter({ hasText: /left click to move window/ });
  const code = sample.locator("pre.code-wrapper");
  await expect(code).toHaveAttribute("tabindex", "0");
  await code.press("ArrowRight");
  await expect
    .poll(() => code.evaluate((pre) => pre.scrollLeft))
    .toBeGreaterThan(0);
  await page.keyboard.press("Tab");
  await expect(
    sample.getByRole("button", { name: "Copy code", exact: true }),
  ).toBeFocused();
});
