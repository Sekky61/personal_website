import type { Palette } from "../types";

export function serializePalette(palette: Palette): string {
  return Object.entries(palette)
    .map(
      ([mode, colors]) =>
        `html.${mode} {\n${Object.entries(colors)
          .map(([token, value]) => `  ${token}: ${value};`)
          .join("\n")}\n}`,
    )
    .join("\n\n");
}
