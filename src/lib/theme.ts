export type ThemeMode = "light" | "dark" | "auto";

export const LEGACY_THEME_STORAGE_KEY = "theme";
export const THEME_PREFERENCE_ID = "theme";
export const THEME_STORAGE_KEY = "personal-website-theme-preferences";

const THEME_STORAGE_ITEM_KEY = `s:${THEME_PREFERENCE_ID}`;

function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "auto";
}

function getModeFromCollectionStorage(
  storageValue: string | null,
): ThemeMode | null {
  if (!storageValue) {
    return null;
  }

  try {
    const parsed = JSON.parse(storageValue);
    const mode =
      typeof parsed === "object" && parsed !== null
        ? (parsed as Record<string, { data?: { mode?: unknown } }>)[
            THEME_STORAGE_ITEM_KEY
          ]?.data?.mode
        : undefined;

    return isThemeMode(mode) ? mode : null;
  } catch {
    return null;
  }
}

function getModeFromLegacyStorage(
  storageValue: string | null,
): ThemeMode | null {
  return isThemeMode(storageValue) ? storageValue : null;
}

export function getLegacyStoredThemeMode(): ThemeMode | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return getModeFromLegacyStorage(
      window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY),
    );
  } catch {
    return null;
  }
}

export function getStoredThemeMode(): ThemeMode {
  if (typeof window === "undefined") {
    return "auto";
  }

  try {
    const mode = getModeFromCollectionStorage(
      window.localStorage.getItem(THEME_STORAGE_KEY),
    );
    if (mode) return mode;
  } catch {
    // The OS preference is still available if access to storage is denied.
  }

  return getLegacyStoredThemeMode() ?? "auto";
}

export function setStoredThemeMode(mode: ThemeMode) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(LEGACY_THEME_STORAGE_KEY, mode);
    window.localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // The selected theme still applies in this tab.
  }
}

function getResolvedThemeMode(mode: ThemeMode): "light" | "dark" {
  if (mode !== "auto") {
    return mode;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function applyThemeMode(mode: ThemeMode) {
  if (typeof window === "undefined") {
    return;
  }

  const resolved = getResolvedThemeMode(mode);
  const root = document.documentElement;

  root.classList.remove("light", "dark");
  root.classList.add(resolved);

  if (mode === "auto") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", mode);
  }

  root.style.colorScheme = resolved;
}

export const THEME_INIT_SCRIPT = `(() => {
  const isMode = (value) => value === 'light' || value === 'dark' || value === 'auto';
  let mode;
  try {
    const raw = window.localStorage.getItem('${THEME_STORAGE_KEY}');
    mode = JSON.parse(raw)?.['${THEME_STORAGE_ITEM_KEY}']?.data?.mode;
  } catch {}
  if (!isMode(mode)) {
    try {
      mode = window.localStorage.getItem('${LEGACY_THEME_STORAGE_KEY}');
    } catch {}
  }

  const root = document.documentElement;
  const explicit = mode === 'light' || mode === 'dark';
  const resolved = explicit ? mode
    : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.classList.remove('light', 'dark');
  root.classList.add(resolved);
  if (explicit) root.setAttribute('data-theme', mode);
  else root.removeAttribute('data-theme');
  root.style.colorScheme = resolved;
})();`;
