import { expect, test } from "@playwright/test";

test("Shared cards survive portfolio, about, home and browser history", async ({
  page,
}) => {
  await page.goto("/portfolio");
  const about = page
    .getByRole("navigation", { name: "Main" })
    .first()
    .getByRole("link", { name: "About me" });
  await expect(
    page
      .getByRole("navigation", { name: "Main" })
      .first()
      .getByRole("link", { name: "Portfolio", exact: true }),
  ).toHaveAttribute("data-status", "active");
  await page.evaluate(() => document.fonts.ready);
  const sourceCard = await page
    .locator(".portfolio-lead .repository-card")
    .boundingBox();
  expect(sourceCard).not.toBeNull();
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const transition = start(...args);
      const types = [...transition.types].join(",");
      transition.finished.then(() => {
        document.documentElement.dataset.transitionFinished = types;
      });
      transition.ready
        .then(() => {
          const root = document.documentElement;
          root.dataset.transitionTypes = [...transition.types].join(",");
          root.dataset.stackingCardOpacity = getComputedStyle(
            root,
            "::view-transition-old(primary-card)",
          ).opacity;
          root.dataset.stackingCardMotion = getComputedStyle(
            root,
            "::view-transition-group(primary-card)",
          ).animationName;
          if (
            transition.types.has("profile-close") ||
            transition.types.has("page-card-morph")
          ) {
            window.setTimeout(() => {
              root.dataset.oldCardMidMotion = getComputedStyle(
                root,
                "::view-transition-old(primary-card)",
              ).opacity;
              root.dataset.newCardMidMotion = getComputedStyle(
                root,
                "::view-transition-new(primary-card)",
              ).opacity;
              root.dataset.cardMidMotionType = types;
            }, 300);
          }
          root.dataset.profileAnimation = getComputedStyle(
            root,
            "::view-transition-new(profile-content)",
          ).animationName;
        })
        .catch(() => {
          document.documentElement.dataset.transitionTypes = "failed";
        });
      return transition;
    };
  });

  await about.click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-types",
    "profile-enter,card-stack",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-profile-animation",
    "profile-arrive",
  );

  await expect(page.locator("html")).toHaveAttribute(
    "data-stacking-card-opacity",
    "1",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-stacking-card-motion",
    /group-anim-primary-card/,
  );
  expect(
    await page.evaluate(() =>
      parseFloat(
        document.documentElement.style.getPropertyValue(
          "--profile-intro-width",
        ),
      ),
    ),
  ).toBe(sourceCard?.width);

  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-finished",
    "profile-enter,card-stack",
  );
  await page.goBack();
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-types",
    "page-card-morph,portfolio-enter",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-finished",
    "page-card-morph,portfolio-enter",
  );
  await page.goForward();
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-types",
    "profile-enter,card-stack",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-profile-animation",
    "profile-arrive",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-finished",
    "profile-enter,card-stack",
  );

  await page
    .getByRole("navigation", { name: "Main" })
    .first()
    .getByRole("link", { name: "Portfolio", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-card-mid-motion-type",
    "page-card-morph,portfolio-enter",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-old-card-mid-motion",
    "0",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-new-card-mid-motion",
    "1",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-finished",
    "page-card-morph,portfolio-enter",
  );

  await about.click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-finished",
    "profile-enter,card-stack",
  );
  await page.getByRole("link", { name: "Michal Majer home" }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-card-mid-motion-type",
    "profile-close",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-old-card-mid-motion",
    "0",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-new-card-mid-motion",
    "1",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-finished",
    "profile-close",
  );
  await expect(page.locator(".home-hero-catchphrase")).toBeVisible();
});

test("Home to About to Portfolio expands a filled card without an abrupt start", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const navigation = page.getByRole("navigation", { name: "Main" }).first();
  await navigation.getByRole("link", { name: "About me" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await page.evaluate(async () => {
    await Promise.all(
      document
        .getAnimations()
        .map((animation) => animation.finished.catch(() => {})),
    );
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const transition = start(...args);
      transition.ready.then(() => {
        const animation = document
          .getAnimations()
          .find(
            (candidate) =>
              candidate instanceof CSSAnimation &&
              candidate.animationName.includes("group-anim-primary-card"),
          );
        if (!animation) return;
        animation.pause();
        animation.currentTime = 0;
        const root = document.documentElement;
        const initialWidth = parseFloat(
          getComputedStyle(root, "::view-transition-group(primary-card)").width,
        );
        animation.currentTime = 50;
        const frame = getComputedStyle(
          root,
          "::view-transition-group(primary-card)",
        );
        const image = getComputedStyle(
          root,
          "::view-transition-new(primary-card)",
        );
        root.dataset.earlyCardGrowth = String(
          (parseFloat(frame.width) - initialWidth) / initialWidth,
        );
        root.dataset.cardFrameHeight = frame.height;
        root.dataset.cardImageHeight = image.height;
        animation.play();
      });
      return transition;
    };
  });
  await navigation
    .getByRole("link", { name: "Portfolio", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-early-card-growth",
    /\d/,
  );
  const geometry = await page.locator("html").evaluate((root) => ({
    growth: Number(root.dataset.earlyCardGrowth),
    frame: parseFloat(root.dataset.cardFrameHeight ?? ""),
    image: parseFloat(root.dataset.cardImageHeight ?? ""),
  }));
  expect(geometry.growth).toBeLessThan(0.25);
  expect(geometry.image).toBeCloseTo(geometry.frame, 0);
});

test("Home and Portfolio share the card in both directions and with reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const transition = start(...args);
      const types = [...transition.types].join(",");
      transition.ready.then(() => {
        const root = document.documentElement;
        const group = getComputedStyle(
          root,
          "::view-transition-group(primary-card)",
        );
        root.dataset.transitionTypes = types;
        root.dataset.sharedCardMotion = group.animationName;
        root.dataset.sharedCardDuration = group.animationDuration;
      });
      transition.finished.then(() => {
        document.documentElement.dataset.transitionFinished = types;
      });
      return transition;
    };
  });
  const navigation = page.getByRole("navigation", { name: "Main" }).first();
  const portfolio = navigation.getByRole("link", {
    name: "Portfolio",
    exact: true,
  });
  const home = page.getByRole("link", { name: "Michal Majer home" });
  for (const destination of ["portfolio", "home", "back", "forward"]) {
    if (destination === "portfolio") await portfolio.click();
    if (destination === "home") await home.click();
    if (destination === "back") await page.goBack();
    if (destination === "forward") await page.goForward();
    const direction =
      destination === "portfolio" || destination === "back" ? "enter" : "leave";
    const types =
      direction === "enter"
        ? "page-card-morph,portfolio-enter"
        : "page-card-morph";
    await expect(page.locator("html")).toHaveAttribute(
      "data-transition-types",
      types,
    );
    await expect(page.locator("html")).toHaveAttribute(
      "data-shared-card-motion",
      /group-anim-primary-card/,
    );
    await expect(page.locator("html")).toHaveAttribute(
      "data-transition-finished",
      types,
    );
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await portfolio.click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-transition-types",
    "page-card-morph,portfolio-enter",
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-shared-card-duration",
    "0.001s",
  );
});

test("Every main page pairs its primary card with every other main page", async ({
  page,
}) => {
  const destinations = [
    { path: "/", name: "Michal Majer home" },
    { path: "/about", name: "About me" },
    { path: "/blog", name: "Blog" },
    { path: "/portfolio", name: "Portfolio" },
  ];
  for (const source of destinations) {
    for (const destination of destinations) {
      if (source.path === destination.path) continue;
      await page.goto(source.path);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("[data-primary-card]")).toHaveCount(1);
      const sourceRadius = await page
        .locator("[data-primary-card]")
        .evaluate((card) => getComputedStyle(card).borderRadius);
      await page.evaluate(() => {
        const start = document.startViewTransition.bind(document);
        document.startViewTransition = (...args) => {
          const transition = start(...args);
          transition.ready
            .then(() => {
              document.documentElement.dataset.primaryCardMotion =
                getComputedStyle(
                  document.documentElement,
                  "::view-transition-group(primary-card)",
                ).animationName;
            })
            .catch(() => {
              document.documentElement.dataset.primaryCardMotion = "failed";
            });
          transition.finished.then(() => {
            document.documentElement.dataset.primaryCardFinished = "true";
          });
          return transition;
        };
      });
      await page
        .getByRole("link", { name: destination.name, exact: true })
        .filter({ visible: true })
        .click();
      await expect(page).toHaveURL(new RegExp(`${destination.path}$`));
      await expect(page.locator("[data-primary-card]")).toHaveCount(1);
      await expect(page.locator("html")).toHaveAttribute(
        "data-primary-card-motion",
        /group-anim-primary-card/,
      );
      await expect(page.locator("html")).toHaveAttribute(
        "data-primary-card-finished",
        "true",
      );
      if (destination.path === "/about") {
        expect(sourceRadius).not.toBe("0px");
        expect(
          await page.evaluate(() =>
            document.documentElement.style.getPropertyValue(
              "--profile-intro-radius",
            ),
          ),
        ).toBe(sourceRadius);
      }
    }
  }
});
