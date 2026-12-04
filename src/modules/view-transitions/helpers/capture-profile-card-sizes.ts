export function captureProfileCardSizes() {
  for (const name of ["intro", "portrait"]) {
    const card = document.querySelector<HTMLElement>(`.home-hero-${name}`);
    if (!card) continue;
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
