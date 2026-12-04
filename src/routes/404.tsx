import { createFileRoute } from "@tanstack/react-router";
import { pageMetadata } from "../lib/metadata/page-metadata";
import { NotFoundPage } from "./__root";

export const Route = createFileRoute("/404")({
  head: () => {
    const metadata = pageMetadata({
      title: "Page Not Found",
      description: "The page you requested could not be found.",
      path: "/404",
    });

    return {
      ...metadata,
      meta: [
        ...metadata.meta,
        { name: "robots", content: "noindex, nofollow" },
      ],
    };
  },
  component: NotFoundPage,
});
