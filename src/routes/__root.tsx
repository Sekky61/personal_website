import {
  ClientOnly,
  createRootRoute,
  HeadContent,
  Link,
  Scripts,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ThemeProvider from "../components/ThemeProvider";
import { APP_DATA } from "../lib/metadata/app-data";
import appCss from "../styles.css?url";

const SiteDevtools = lazy(
  () => import("../modules/palette-devtools/components/SiteDevtools"),
);

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        property: "og:site_name",
        content: APP_DATA.appName,
      },
      {
        title: "Michal Majer — Software and Web Development",
      },
      {
        name: "description",
        content: APP_DATA.appDescription,
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:title",
        content: "Michal Majer — Software and Web Development",
      },
      {
        property: "og:description",
        content: APP_DATA.appDescription,
      },
      ...(APP_DATA.siteUrl
        ? [
            {
              property: "og:image",
              content: `${APP_DATA.siteUrl}${APP_DATA.defaultShareImage}`,
            },
          ]
        : []),
      {
        property: "og:image:alt",
        content: "Michal Majer — Software and Web Development",
      },
      {
        property: "og:locale",
        content: "en_US",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: "Michal Majer — Software and Web Development",
      },
      {
        name: "twitter:description",
        content: APP_DATA.appDescription,
      },
      ...(APP_DATA.siteUrl
        ? [
            {
              name: "twitter:image",
              content: `${APP_DATA.siteUrl}${APP_DATA.defaultShareImage}`,
            },
          ]
        : []),
      {
        name: "twitter:image:alt",
        content: "Michal Majer — Software and Web Development",
      },
    ],
    links: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/assets/mm_small.svg",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const artwork = useRouterState({
    select: (state) => state.location.pathname === "/og-card",
  });
  const mainRef = useRef<HTMLElement>(null);
  const router = useRouter();

  useEffect(
    () =>
      router.subscribe(
        "onRendered",
        ({ fromLocation, pathChanged, toLocation }) => {
          const main = mainRef.current;
          if (!main || !fromLocation || !pathChanged || toLocation.hash) return;

          const wentBack =
            toLocation.state.__TSR_index < fromLocation.state.__TSR_index;
          const articleLink =
            wentBack && fromLocation.pathname.startsWith("/post/")
              ? Array.from(
                  main.querySelectorAll<HTMLAnchorElement>(
                    "a[data-article-preview]",
                  ),
                ).find(
                  (link) =>
                    link.getAttribute("href") === fromLocation.publicHref,
                )
              : undefined;

          (articleLink ?? main).focus({ preventScroll: true });
          articleLink?.scrollIntoView({ block: "nearest" });
        },
      ),
    [router],
  );

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="background body-large [overflow-wrap:anywhere]">
        {artwork ? (
          children
        ) : (
          <ThemeProvider>
            <a href="#main-content" className="skip-link">
              Skip to content
            </a>
            <div className="min-h-screen grid grid-rows-layout">
              <Header />
              <div className="small-container relative px-4 mt-8 md:mt-10">
                <main id="main-content" ref={mainRef} tabIndex={-1}>
                  {children}
                </main>
              </div>
              <Footer />
            </div>
          </ThemeProvider>
        )}
        {import.meta.env.DEV && !artwork && (
          <ClientOnly>
            <Suspense fallback={null}>
              <SiteDevtools />
            </Suspense>
          </ClientOnly>
        )}
        <Scripts />
      </body>
    </html>
  );
}

export function NotFoundPage() {
  return (
    <section className="p-8">
      <h1 className="display-medium mb-4">Page not found</h1>
      <Link to="/" className="link">
        Back to home
      </Link>
    </section>
  );
}
