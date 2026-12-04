import { expect, test } from "@playwright/test";

test("A visitor arrives and discovers Michal and his latest posts", async ({
  page,
}) => {
  await test.step("Open /", async () => {
    await page.goto("/");
  });

  await expect(page).toHaveTitle(/Majer/);
  await expect(page.getByText("Hi, I'm Michal.")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Latest posts" }),
  ).toBeVisible();
});
