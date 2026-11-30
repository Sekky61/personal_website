import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { isValidElement } from "react";
import { LspCode, MarkdownCode } from "./CodeSample";
import { LinkHeading } from "./LinkHeading";

function joinClassNames(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

function ExternalLink({
  children,
  className,
  href,
  rel,
  target,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  const isExternal = href ? /^(https?:)?\/\//.test(href) : false;

  return (
    <a
      {...props}
      href={href}
      target={target ?? (isExternal ? "_blank" : undefined)}
      rel={rel ?? (isExternal ? "noreferrer" : undefined)}
      className={joinClassNames("link", className)}
    >
      {children}
    </a>
  );
}

function MarkdownPre({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
  if (!isValidElement(children)) {
    return <pre {...props}>{children}</pre>;
  }

  const codeProps = children.props as {
    children?: ReactNode;
    className?: string;
  };

  return (
    <MarkdownCode
      language={codeProps.className?.replace("language-", "") || "text"}
    >
      {codeProps.children}
    </MarkdownCode>
  );
}

function ArticleSection({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return (
    <section {...props} className={joinClassNames("my-10", className)}>
      {children}
    </section>
  );
}

function CustomImage({
  alt,
  className,
  ...props
}: ComponentPropsWithoutRef<"img">) {
  return (
    <figure className="my-8 overflow-hidden rounded-[1.5rem]">
      <img
        {...props}
        alt={alt}
        className={joinClassNames("w-full rounded-[1.5rem]", className)}
        loading="lazy"
        decoding="async"
      />
      {alt ? (
        <figcaption className="body-medium mt-3 text-center opacity-80">
          {alt}
        </figcaption>
      ) : null}
    </figure>
  );
}

function ArticleParagraph({
  children,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  if (
    isValidElement<ComponentPropsWithoutRef<"img">>(children) &&
    children.type === "img"
  ) {
    return <CustomImage {...children.props} />;
  }

  return <p {...props}>{children}</p>;
}

export const mdxComponents = {
  h2: LinkHeading,
  a: ExternalLink,
  pre: MarkdownPre,
  section: ArticleSection,
  p: ArticleParagraph,
  LspCode,
  MarkdownCode,
} as const;
