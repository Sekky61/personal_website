import darkCss from "#/styles/material-tokens/theme/dark.css?raw";
import lightCss from "#/styles/material-tokens/theme/light.css?raw";
import type { Palette, PaletteMode } from "../types";

export function readDefaultPalette(): Palette {
  const palette: Palette = { light: {}, dark: {} };
  for (const mode of ["light", "dark"] satisfies PaletteMode[]) {
    const probe = document.createElement("div");
    probe.className = mode;
    probe.hidden = true;
    const source = mode === "light" ? lightCss : darkCss;
    const declarations = [
      ...source.matchAll(/(--(?:md-sys-color|site)-[\w-]+):\s*([^;]+);/g),
    ];
    for (const [, name, value] of declarations) {
      probe.style.setProperty(name, value);
    }
    document.body.append(probe);
    const computed = getComputedStyle(probe);
    for (const [, name] of declarations) {
      // Resolve aliases on the probe without changing the page's active theme.
      probe.style.color = `var(${name})`;
      const channels = computed.color.match(/[\d.]+/g);
      if (!channels || channels.length < 3) {
        throw new Error(`Cannot resolve palette token ${name}`);
      }
      palette[mode][name] = `#${channels
        .slice(0, 3)
        .map((value) => Math.round(Number(value)).toString(16).padStart(2, "0"))
        .join("")}`;
    }
    probe.remove();
  }
  return palette;
}
