import type { ImgHTMLAttributes } from "react";

type ProgressiveImageProps = Pick<
  ImgHTMLAttributes<HTMLImageElement>,
  "alt" | "className" | "decoding" | "fetchPriority" | "loading"
> & {
  src: string;
};

export function ProgressiveImage({
  src,
  alt,
  className,
  decoding,
  fetchPriority,
  loading,
}: ProgressiveImageProps) {
  return (
    <img
      alt={alt}
      src={src}
      className={`${className ?? ""} relative z-10`}
      decoding={decoding}
      fetchPriority={fetchPriority}
      loading={loading}
    />
  );
}
