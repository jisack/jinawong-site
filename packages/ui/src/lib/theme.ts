// Framework-free theme helpers. Safe to import from a plain <script> so pages
// that never hydrate React can still toggle the theme.

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "jj-theme";

/**
 * Browser UI colour (`<meta name="theme-color">`) per theme. Mirrors `--jj-color-bg`
 * in tokens.scss; the inline script in the site's Base layout uses the same values.
 */
export const THEME_COLORS: Record<Theme, string> = { light: "#f8fafc", dark: "#070b14" };

/** Point `<meta name="theme-color">` at the active theme so the mobile browser bar matches the page. */
export function syncThemeColor(theme: Theme = getTheme()): void {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

export function getTheme(): Theme {
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "light" || explicit === "dark") return explicit;
  // Dark-first design: dark until the visitor explicitly picks light.
  return "dark";
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  syncThemeColor(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked (private mode); the theme still applies for this page.
  }
}

export function toggleTheme(): Theme {
  const next: Theme = getTheme() === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

/**
 * Progressive enhancement for server-rendered `[data-theme-toggle]` buttons
 * that are not hydrated as React islands. No React required.
 */
export function bindThemeToggles(root: ParentNode = document): void {
  const buttons = () => root.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");
  const sync = (theme: Theme) => buttons().forEach((b) => b.setAttribute("aria-pressed", String(theme === "dark")));
  sync(getTheme());
  buttons().forEach((button) => button.addEventListener("click", () => sync(toggleTheme())));
  new MutationObserver(() => sync(getTheme())).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
}

// Other framework-free helpers, exported here so pages need one import.
export { bindLinkMenus } from "./linkMenu";
export { MARQUEE_STORAGE_KEY, bindMarqueeToggles, isMarqueePaused, setMarqueePaused } from "./marquee";
export { bindLightbox } from "./lightbox";
