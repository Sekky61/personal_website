import { createFileRoute } from "@tanstack/react-router";
import { pageTitle } from "../lib/metadata/page-title";
import { AboutPage } from "../modules/about/components/AboutPage";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: pageTitle("About me"),
      },
    ],
  }),
  component: AboutPage,
});
