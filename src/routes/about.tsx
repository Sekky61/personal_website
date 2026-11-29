import { Suspense, use } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { getAboutContent } from "../lib/content";
import { pageTitle } from "../lib/metadata/page-title";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: pageTitle("About me"),
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <h1 className="display-large mb-6">About me</h1>
      <Suspense fallback={<p>Loading…</p>}>
        <AboutContent />
      </Suspense>
    </>
  );
}

function AboutContent() {
  const about = use(getAboutContent());
  const Content = about.Content;
  return <Content />;
}
