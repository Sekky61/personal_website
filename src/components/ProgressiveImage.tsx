import type { ImgHTMLAttributes } from "react";
import { useState } from "react";

type ProgressiveImageProps = Pick<
  ImgHTMLAttributes<HTMLImageElement>,
  "alt" | "className" | "decoding" | "fetchPriority" | "loading"
> & {
  src: string;
  placeholder?: string;
};

export function ProgressiveImage({
  src,
  placeholder,
  alt,
  className,
  decoding,
  fetchPriority,
  loading,
}: ProgressiveImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      alt={alt}
      src={src}
      className={`${className ?? ""} transition-opacity duration-300 ${loaded || !placeholder ? "opacity-100" : "opacity-0"}`}
      decoding={decoding}
      fetchPriority={fetchPriority}
      loading={loading}
      onLoad={() => setLoaded(true)}
    />
  );
}
