import { siteOrigin } from "./site-origin";

export const APP_DATA = {
  appName: "Majer",
  authorName: "Michal Majer",
  siteUrl: siteOrigin(
    import.meta.env.PUBLIC_SITE_URL ?? "https://dev.majer.cz",
  ),
  defaultShareImage: "/og-default.png",
  appDescription:
    "Michal Majer is a software developer sharing practical notes on programming, web development, open-source projects, and lessons from building software.",
  linkedinUrl: "https://www.linkedin.com/in/michal-majer-2b484a237/",
  githubUrl: "https://github.com/Sekky61",
  feedbackUrl: "https://github.com/Sekky61/personal_website/issues",
} as const;
