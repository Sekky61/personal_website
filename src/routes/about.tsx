import { createFileRoute } from "@tanstack/react-router";
import { pageMetadata } from "../lib/metadata/page-metadata";
import { AboutPage } from "../modules/about/components/AboutPage";

export const Route = createFileRoute("/about")({
  head: () =>
    pageMetadata({
      title: "About Michal Majer, Software Developer in Prague",
      description:
        "Learn about Michal Majer, a software developer in Prague: his background, interests, work, and the tools he uses to build software.",
      path: "/about",
    }),
  component: AboutPage,
});
