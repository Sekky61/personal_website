import { useRef, useState } from "react";
import { applyThemeMode } from "#/lib/theme";
import { copyPalette } from "../helpers/copy-palette";
import { serializePalette } from "../helpers/serialize-palette";
import type { Palette, PaletteMode } from "../types";

export function PalettePanel({
  palette,
  defaults,
  onChange,
  onReset,
}: {
  palette: Palette;
  defaults: Palette;
  onChange: (mode: PaletteMode, token: string, value: string) => void;
  onReset: () => void;
}) {
  const [mode, setMode] = useState<PaletteMode>(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );
  const [status, setStatus] = useState("");
  const outputRef = useRef<HTMLTextAreaElement>(null);
  const output = serializePalette(palette);

  return (
    <section
      aria-label="Palette editor"
      style={{
        height: "100%",
        overflow: "auto",
        padding: 16,
        boxSizing: "border-box",
        background: "#15181e",
        color: "#f1f3f5",
        font: "14px/1.5 system-ui",
        colorScheme: "dark",
        userSelect: "text",
        WebkitUserSelect: "text",
      }}
    >
      <style>{`
        .palette-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .palette-editor button { padding: 6px 12px; border: 1px solid #657080; border-radius: 6px; background: #252b35; color: #f1f3f5; cursor: pointer; }
        .palette-editor button[aria-pressed="true"] { background: #345b91; border-color: #9dc7ff; }
        .palette-editor :focus-visible { outline: 2px solid #9dc7ff; outline-offset: 3px; }
        .palette-colors { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 8px 20px; margin: 16px 0; }
        .palette-color { display: flex; align-items: center; gap: 10px; }
        .palette-color input { flex-shrink: 0; width: 44px; height: 32px; padding: 2px; cursor: pointer; }
        .palette-color code { display: block; color: #b7c1ce; font-size: 12px; }
      `}</style>
      <div className="palette-editor">
        <div className="palette-toolbar">
          <strong>Palette</strong>
          {(["light", "dark"] satisfies PaletteMode[]).map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={mode === value}
              onClick={() => {
                setMode(value);
                applyThemeMode(value);
                setStatus("");
              }}
            >
              {value === "light" ? "Light" : "Dark"}
            </button>
          ))}
          <button
            type="button"
            onClick={async () => {
              const field = outputRef.current;
              if (!field) return;
              const copied = await copyPalette(field);
              setStatus(
                copied
                  ? "Copied both themes."
                  : "CSS selected. Press Ctrl+C or ⌘C to copy.",
              );
            }}
          >
            Copy
          </button>
          <button
            type="button"
            onClick={() => {
              onReset();
              setStatus("Both palettes reset.");
            }}
          >
            Reset
          </button>
          <span role="status">{status}</span>
        </div>
        <p>
          Changes preview live. Copy both themes before refreshing. Reset
          restores both palettes.
        </p>
        <div className="palette-colors">
          {Object.entries(palette[mode])
            .sort(([a], [b]) =>
              a
                .replace("--md-sys-color-on-", "--md-sys-color-")
                .localeCompare(
                  b.replace("--md-sys-color-on-", "--md-sys-color-"),
                ),
            )
            .map(([token, color]) => {
              const role = token
                .replace(/^--md-sys-color-/, "")
                .replace(/^--site-/, "");
              const label = role
                .replace(/^on-/, "Text on ")
                .replaceAll("-", " ");
              const changed = color !== defaults[mode][token];
              return (
                <div key={token} className="palette-color">
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      flex: 1,
                    }}
                  >
                    <input
                      type="color"
                      aria-label={label}
                      value={color}
                      onChange={(event) => {
                        onChange(mode, token, event.target.value);
                        setStatus("");
                      }}
                    />
                    <span>
                      {label}
                      <code>
                        {role} · {color}
                      </code>
                    </span>
                  </label>
                  {changed && (
                    <button
                      type="button"
                      aria-label={`Reset ${label}`}
                      onClick={() => {
                        onChange(mode, token, defaults[mode][token]);
                        setStatus(`${label} reset.`);
                      }}
                    >
                      Reset
                    </button>
                  )}
                </div>
              );
            })}
        </div>
        <label style={{ display: "block" }}>
          CSS for both themes
          <textarea
            ref={outputRef}
            onFocus={(event) => event.currentTarget.select()}
            readOnly
            value={output}
            spellCheck={false}
            style={{
              display: "block",
              width: "100%",
              height: 160,
              boxSizing: "border-box",
              background: "#0c1016",
              color: "#f1f3f5",
              border: "1px solid #657080",
              padding: 8,
              font: "12px/1.5 monospace",
              userSelect: "text",
              WebkitUserSelect: "text",
            }}
          />
        </label>
      </div>
    </section>
  );
}
