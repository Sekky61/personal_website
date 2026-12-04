import { createFileRoute } from "@tanstack/react-router";
import { pageTitle } from "../lib/metadata/page-title";
import { DevPage } from "../modules/dev/components/DevPage";

export const Route = createFileRoute("/dev")({
  head: () => ({
    meta: [
      {
        title: pageTitle("Nothing to see here"),
      },
      {
        name: "robots",
        content: "noindex",
      },
    ],
  }),
  component: DevRoute,
});

function DevRoute() {
  return <DevPage />;
}
