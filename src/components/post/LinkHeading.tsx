import type { ComponentPropsWithoutRef } from "react";
import { makeSlug } from "#/modules/markdown/helpers/make-slug";
import { readTextContent } from "#/modules/markdown/helpers/read-text-content";

export function LinkHeading({
  children,
  id,
  ...props
}: ComponentPropsWithoutRef<"h2">) {
  const slug = id || makeSlug(readTextContent(children));

  return (
    <h2 {...props} id={slug || undefined}>
      {slug ? (
        <a href={`#${slug}`} className="heading-permalink">
          {children}
        </a>
      ) : (
        children
      )}
    </h2>
  );
}
