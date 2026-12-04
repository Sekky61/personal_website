import { expect, test } from "@playwright/test";

test("A visitor browses public repositories and recognises the private project", async ({
  page,
}) => {
  await test.step("Open /portfolio", async () => {
    await page.goto("/portfolio");
  });

  const main = page.getByRole("main");
  const projects = main.getByRole("link", {
    name: /view repository.*opens in a new tab/i,
  });
  await expect(projects).toHaveCount(6);
  const lifeOrganizer = main.getByRole("article", { name: "Life organizer" });
  await expect(lifeOrganizer).toBeVisible();
  await expect(lifeOrganizer.getByRole("link")).toHaveCount(0);
  await expect(
    lifeOrganizer.locator(".repository-preview > img"),
  ).toHaveAttribute("src", "/img/portfolio/life-organizer.webp");
  const featured = projects.first();
  await expect(featured).toHaveAccessibleName(/RISC-V simulator/);
  await expect(featured).toHaveAttribute(
    "href",
    "https://github.com/Sekky61/riscv-sim",
  );
  await expect(featured).toHaveAttribute("target", "_blank");
  await expect(
    main
      .getByRole("region", { name: "RISC-V simulator" })
      .getByRole("heading", { level: 2 }),
  ).toHaveText("RISC-V simulator");
  await featured.focus();
  await expect(featured).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  await expect(projects.nth(1)).toBeFocused();
});

test("A mobile visitor browses every project without horizontal page scrolling", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await test.step("Open /portfolio", async () => {
    await page.goto("/portfolio");
  });

  const projects = page.getByRole("main").locator(".repository-card");
  await expect(projects).toHaveCount(7);
  for (const project of await projects.all()) {
    await project.scrollIntoViewIfNeeded();
    const image = project.locator(".repository-preview > img");
    await expect
      .poll(() =>
        image.evaluate((image) =>
          image instanceof HTMLImageElement ? image.naturalWidth : 0,
        ),
      )
      .toBeGreaterThan(0);
  }

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("A visitor reads project context and recognises Life organizer as private", async ({
  page,
}) => {
  await test.step("Open /portfolio", async () => {
    await page.goto("/portfolio");
  });

  const main = page.getByRole("main");
  await expect(main.locator(".portfolio-project-context")).toHaveCount(3);
  await expect(
    main.locator(".repository-card .portfolio-project-context"),
  ).toHaveCount(0);
  const nixStory = main.locator(".portfolio-project").filter({
    has: page.getByRole("heading", { name: "Nix config", exact: true }),
  });
  await expect(nixStory.locator(".portfolio-project-context")).toBeVisible();
  await expect(nixStory.getByRole("link")).toHaveAttribute(
    "href",
    "https://github.com/Sekky61/nix-config",
  );
  await expect(main.locator(".repository-card dl")).toHaveCount(0);
  const privateCard = main.getByRole("article", { name: "Life organizer" });
  const privateTags = privateCard
    .locator(".repository-details > div")
    .filter({ has: page.getByText("Private", { exact: true }) });
  await expect(privateTags.getByText("Private", { exact: true })).toBeVisible();
  await expect(privateTags.getByText("Convex", { exact: true })).toBeVisible();
  await expect(main.getByText("Private project", { exact: true })).toHaveCount(
    0,
  );
  await expect(
    main
      .getByRole("region", { name: "More projects" })
      .locator(".repository-card"),
  ).toHaveCount(3);
});

test("A visitor finds the pre-ai label alongside each project’s technologies", async ({
  page,
}) => {
  await test.step("Open /portfolio", async () => {
    await page.goto("/portfolio");
  });

  const main = page.getByRole("main");
  await expect(main.getByText("pre-ai", { exact: true })).toHaveCount(4);
  for (const name of [
    "RISC-V simulator",
    "Volumetric raycaster",
    "Katana",
    "Advent of Code solutions",
  ]) {
    const heading = page.getByRole("heading", { name, exact: true });
    const project =
      name === "Katana" || name === "Advent of Code solutions"
        ? main.getByRole("listitem").filter({ has: heading })
        : main.locator("section").filter({ has: heading });
    const card = project.locator(".repository-card");
    const tagGroup = card
      .locator(".repository-details > div")
      .filter({ has: page.getByText("pre-ai", { exact: true }) });
    await expect(tagGroup.getByText("pre-ai", { exact: true })).toBeVisible();
    await expect(tagGroup.locator(":scope > span")).toHaveCount(
      name === "RISC-V simulator" || name === "Katana"
        ? 4
        : name === "Volumetric raycaster"
          ? 3
          : 2,
    );
  }
  await expect(
    main.locator(".repository-card").getByText("pre-ai", { exact: true }),
  ).toHaveCount(4);
  await expect(
    main
      .locator(".portfolio-project-context")
      .getByText("pre-ai", { exact: true }),
  ).toHaveCount(0);
});

test("A visitor discovers the featured simulator and reads the supporting project stories", async ({
  page,
}) => {
  await test.step("Open /portfolio", async () => {
    await page.goto("/portfolio");
  });
  const hero = page.getByRole("region", {
    name: "RISC-V simulator",
    exact: true,
  });
  const heroCard = hero.locator(".repository-card[data-featured]");
  await expect(
    heroCard.getByRole("heading", { name: "RISC-V simulator" }),
  ).toBeVisible();
  await expect(heroCard.locator(".repository-description")).toHaveCount(1);
  await expect(heroCard.getByText("Java", { exact: true })).toBeVisible();
  await expect(hero.locator(".portfolio-project-context")).toHaveCount(0);
  await expect(
    page.getByRole("main").getByText("Computer graphics", { exact: true }),
  ).toHaveCount(1);
  await expect(heroCard.locator(".repository-preview img")).toHaveCSS(
    "object-fit",
    "cover",
  );
  for (const [name, technology] of [
    ["Life organizer", "Convex"],
    ["Nix config", "Nix"],
    ["Volumetric raycaster", "Rust"],
  ]) {
    const project = page.getByRole("region", { name, exact: true });
    const card = project.locator(".repository-card");
    await expect(
      card.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
    await expect(card.getByText(technology, { exact: true })).toBeVisible();
    await expect(card.locator(".repository-description")).toHaveCount(0);
    await expect(
      project.locator(".portfolio-project-context > p").nth(1),
    ).not.toBeEmpty();
    await expect(
      project.locator(".portfolio-project-context").getByRole("heading"),
    ).toHaveCount(0);
  }
  await expect(
    page
      .getByRole("region", { name: "More projects" })
      .locator(".repository-card .repository-description"),
  ).toHaveCount(3);
});
