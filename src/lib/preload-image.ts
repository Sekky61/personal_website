export function preloadImage(src: string) {
  if (typeof window === "undefined") return;

  const image = new Image();
  image.src = src;
}
