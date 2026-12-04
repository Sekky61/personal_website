import type { CSSProperties } from "react";
import { ProgressiveImage } from "../ProgressiveImage";

export function ArticleCover({
  src,
  placeholder,
  style,
}: {
  src: string;
  placeholder?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className="article-transition-image article-cover relative overflow-hidden"
      style={style}
    >
      {placeholder ? (
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${placeholder}")` }}
        />
      ) : null}
      <ProgressiveImage
        alt=""
        src={src}
        {...(placeholder ? { placeholder } : {})}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}
