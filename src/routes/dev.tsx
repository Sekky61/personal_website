import { createFileRoute } from "@tanstack/react-router";
import { pageMetadata } from "../lib/metadata/page-metadata";
import { DevPage } from "../modules/dev/components/DevPage";

export const Route = createFileRoute("/dev")({
  head: () => {
    const metadata = pageMetadata({
      title: "Development Tools",
      description: "Development tools for the Majer personal website.",
      path: "/dev",
    });
    return {
      ...metadata,
      meta: [
        ...metadata.meta,
        { name: "robots", content: "noindex, nofollow" },
      ],
    };
  },
  component: DevRoute,
});

function DevRoute() {
  return <DevPage />;
}
