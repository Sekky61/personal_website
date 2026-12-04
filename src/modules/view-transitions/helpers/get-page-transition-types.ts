export function getPageTransitionTypes({
  fromLocation,
  toLocation,
  pathChanged,
}: {
  fromLocation?: { pathname: string } | undefined;
  toLocation: { pathname: string };
  pathChanged: boolean;
}): string[] | false {
  if (!pathChanged || !fromLocation) return false;
  const from = fromLocation.pathname;
  const to = toLocation.pathname;
  const fromHasCard =
    ["/", "/about", "/blog", "/portfolio"].includes(from) ||
    from.startsWith("/post/");
  const toHasCard =
    ["/", "/about", "/blog", "/portfolio"].includes(to) ||
    to.startsWith("/post/");

  if (to === "/about") {
    if (from === "/") return ["profile-open"];
    return fromHasCard ? ["profile-enter", "card-stack"] : ["profile-enter"];
  }
  if (from === "/about" && to === "/") return ["profile-close"];
  if (to.startsWith("/post/") && (from === "/blog" || from === "/"))
    return ["article-open"];
  if (from.startsWith("/post/") && to === "/blog") return ["article-close"];
  if (!fromHasCard || !toHasCard) return false;
  return to === "/portfolio"
    ? ["page-card-morph", "portfolio-enter"]
    : ["page-card-morph"];
}
