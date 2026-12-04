import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { captureProfileCardSizes } from "./modules/view-transitions/helpers/capture-profile-card-sizes";
import { getPageTransitionTypes } from "./modules/view-transitions/helpers/get-page-transition-types";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    notFoundMode: "root",
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 30 * 60 * 1000,
    defaultViewTransition: {
      types: getPageTransitionTypes,
    },
  });

  router.subscribe("onBeforeNavigate", ({ fromLocation, toLocation }) => {
    if (
      toLocation.pathname === "/about" &&
      fromLocation?.pathname !== "/about"
    ) {
      captureProfileCardSizes();
    }
  });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
