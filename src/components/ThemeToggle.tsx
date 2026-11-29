import { ClientOnly } from "@tanstack/react-router";
import { Laptop, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import {
  applyThemeMode,
  getStoredThemeMode,
  setStoredThemeMode,
  type ThemeMode,
} from "#/lib/theme";

export default function ThemeToggle() {
  return (
    <ClientOnly
      fallback={<ThemeToggleButton label="Theme mode: auto." mode="auto" />}
    >
      <ThemeToggleContent />
    </ClientOnly>
  );
}

function ThemeToggleContent() {
  const [mode, setMode] = useState<ThemeMode>(() => getStoredThemeMode());

  useEffect(() => {
    applyThemeMode(mode);
  }, [mode]);

  useEffect(() => {
    if (mode !== "auto") {
      return;
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyThemeMode("auto");

    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
    };
  }, [mode]);

  function toggleMode() {
    const nextMode: ThemeMode =
      mode === "light" ? "dark" : mode === "dark" ? "auto" : "light";

    setMode(nextMode);
    setStoredThemeMode(nextMode);
  }

  const label =
    mode === "auto"
      ? "Theme mode: auto (system). Click to switch to light mode."
      : `Theme mode: ${mode}. Click to switch mode.`;

  const icon =
    mode === "auto" ? (
      <Laptop size={18} />
    ) : mode === "dark" ? (
      <Moon size={18} />
    ) : (
      <Sun size={18} />
    );

  return (
    <ThemeToggleButton
      label={label}
      mode={mode}
      onClick={toggleMode}
      icon={icon}
    />
  );
}

function ThemeToggleButton({
  icon,
  label,
  mode,
  onClick,
}: {
  icon?: React.ReactNode;
  label: string;
  mode: ThemeMode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      data-theme-toggle-mode={mode}
      className="group easing-standard duration-short3 flex h-[48px] w-[48px] items-center justify-center rounded-full text-theme-toggle-icon transition hover:bg-theme-toggle-hover"
    >
      {icon ?? <Laptop size={18} />}
    </button>
  );
}
