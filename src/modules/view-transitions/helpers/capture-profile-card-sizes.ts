export function captureProfileCardSizes() {
  if (typeof document === "undefined") return;
  for (const name of ["intro", "portrait"]) {
    const card = document.querySelector<HTMLElement>(
      name === "intro" ? "[data-primary-card]" : ".home-hero-portrait",
    );
    if (!card) {
      for (const property of ["width", "height", "radius"]) {
        document.documentElement.style.removeProperty(
          `--profile-${name}-${property}`,
        );
      }
      continue;
    }
    const rect = card.getBoundingClientRect();
    const root = document.documentElement.style;
    root.setProperty(`--profile-${name}-width`, `${rect.width}px`);
    root.setProperty(`--profile-${name}-height`, `${rect.height}px`);
    root.setProperty(
      `--profile-${name}-radius`,
      getComputedStyle(card).borderRadius,
    );
  }
}
