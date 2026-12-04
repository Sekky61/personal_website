import { expect, it } from "vitest";
import { getPageTransitionTypes } from "./get-page-transition-types";

it.each([
  ["/", "/about", ["profile-open"]],
  ["/portfolio", "/about", ["profile-enter", "card-stack"]],
  ["/blog", "/about", ["profile-enter", "card-stack"]],
  ["/", "/blog", ["page-card-morph"]],
  ["/blog", "/", ["page-card-morph"]],
  ["/about", "/blog", ["page-card-morph"]],
  ["/post/example", "/about", ["profile-enter", "card-stack"]],
  ["/post/example", "/", ["page-card-morph"]],
  ["/post/example", "/portfolio", ["page-card-morph", "portfolio-enter"]],
  ["/about", "/", ["profile-close"]],
  ["/about", "/portfolio", ["page-card-morph", "portfolio-enter"]],
  ["/blog", "/portfolio", ["page-card-morph", "portfolio-enter"]],
  ["/", "/portfolio", ["page-card-morph", "portfolio-enter"]],
  ["/portfolio", "/blog", ["page-card-morph"]],
  ["/portfolio", "/", ["page-card-morph"]],
  ["/blog", "/post/example", ["article-open"]],
  ["/portfolio", "/post/example", ["page-card-morph"]],
  ["/post/example", "/blog", ["article-close"]],
] as const)("selects the destination scene for %s → %s", (from, to, type) => {
  expect(
    getPageTransitionTypes({
      fromLocation: { pathname: from },
      toLocation: { pathname: to },
      pathChanged: true,
    }),
  ).toEqual(type);
});

it("does not animate initial rendering or same-page changes", () => {
  expect(
    getPageTransitionTypes({
      toLocation: { pathname: "/portfolio" },
      pathChanged: true,
    }),
  ).toBe(false);
  expect(
    getPageTransitionTypes({
      fromLocation: { pathname: "/portfolio" },
      toLocation: { pathname: "/portfolio" },
      pathChanged: false,
    }),
  ).toBe(false);
});
