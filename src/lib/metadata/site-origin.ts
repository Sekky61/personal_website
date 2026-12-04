export function siteOrigin(value: unknown): string | undefined {
  if (value === undefined || value === "") return undefined;
  if (typeof value !== "string")
    throw new Error("PUBLIC_SITE_URL must be an HTTP(S) origin.");
  const url = new URL(value);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "PUBLIC_SITE_URL must be an HTTP(S) origin without credentials, path, query or fragment.",
    );
  }
  return url.origin;
}
