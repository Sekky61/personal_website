import { TanStackDevtools } from "@tanstack/react-devtools";
import {
  createRootRoute,
  HeadContent,
  Link,
  Scripts,
  useRouter,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { useEffect, useRef } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ThemeProvider from "../components/ThemeProvider";
import { APP_DATA } from "../lib/metadata/app-data";
import appCss from "../styles.css?url";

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
        title: APP_DATA.appName,
      },
      {
        name: "description",
        content: APP_DATA.appDescription,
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
        <TanStackDevtools
          config={{
            position: "bottom-right",
          }}
          plugins={[
            {
              name: "Tanstack Router",
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  );
}

function NotFoundPage() {
  return (
    <section className="p-8">
      <h1 className="display-medium mb-4">Page not found</h1>
      <Link to="/" className="link">
        Back to home
      </Link>
    </section>
  );
}
