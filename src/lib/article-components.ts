import type { ComponentType } from "react";

export const articleComponents = import.meta.glob<ComponentType>(
  "../content/articles/*.mdx",
  { eager: true, import: "default" },
);
