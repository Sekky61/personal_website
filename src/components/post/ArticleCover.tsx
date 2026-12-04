import type { CSSProperties } from "react";
import { useState } from "react";

export function ArticleCover({
  src,
  placeholder,
  style,
}: {
  src: string;
  placeholder?: string;
  style?: CSSProperties;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className="article-transition-image article-cover relative overflow-hidden"
      style={{
        ...style,
        ...(placeholder
          ? {
              backgroundImage: `url("${placeholder}")`,
              backgroundSize: "cover",
            }
          : {}),
      }}
    >
      <img
        alt=""
        src={src}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
