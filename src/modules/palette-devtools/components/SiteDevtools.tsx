import { TanStackDevtools } from "@tanstack/react-devtools";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { useEffect, useState } from "react";
import { readDefaultPalette } from "../helpers/read-default-palette";
import { serializePalette } from "../helpers/serialize-palette";
import type { Palette } from "../types";
import { PalettePanel } from "./PalettePanel";

export default function SiteDevtools() {
  const [defaults, setDefaults] = useState<Palette | null>(null);
  const [palette, setPalette] = useState<Palette | null>(null);
  useEffect(() => {
    const initial = readDefaultPalette();
    setDefaults(initial);
    setPalette(initial);
  }, []);

  return (
    <>
      {palette && (
        <style data-palette-preview>{serializePalette(palette)}</style>
      )}
      <TanStackDevtools
        config={{ position: "bottom-right" }}
        plugins={[
          { name: "Tanstack Router", render: <TanStackRouterDevtoolsPanel /> },
          {
            name: "Palette",
            render:
              palette && defaults ? (
                <PalettePanel
                  palette={palette}
                  defaults={defaults}
                  onChange={(mode, token, value) =>
                    setPalette(
                      (current) =>
                        current && {
                          ...current,
                          [mode]: { ...current[mode], [token]: value },
                        },
                    )
                  }
                  onReset={() => setPalette(defaults)}
                />
              ) : (
                <p>Loading palette…</p>
              ),
          },
        ]}
      />
    </>
  );
}
