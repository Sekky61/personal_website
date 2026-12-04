import { APP_DATA } from "./app-data";
import { pageTitle } from "./page-title";

export function pageMetadata({
  title,
  description,
  path,
  image = APP_DATA.defaultShareImage,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}) {
  const fullTitle = pageTitle(title);
  const url = APP_DATA.siteUrl
    ? new URL(path, APP_DATA.siteUrl).href
    : undefined;
  const imageUrl = APP_DATA.siteUrl
    ? new URL(image, APP_DATA.siteUrl).href
    : undefined;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      ...(url ? [{ property: "og:url", content: url }] : []),
      ...(imageUrl ? [{ property: "og:image", content: imageUrl }] : []),
      { property: "og:image:alt", content: fullTitle },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      ...(imageUrl ? [{ name: "twitter:image", content: imageUrl }] : []),
      { name: "twitter:image:alt", content: fullTitle },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
  };
}
