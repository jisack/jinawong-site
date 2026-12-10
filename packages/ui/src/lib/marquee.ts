// Framework-free Pause/Play for server-rendered marquees (`[data-marquee-toggle]`).
// The paused state lives on <html data-marquee="paused"> so CSS can stop the animation
// before first paint (the site's inline head script reads the same storage key).

export const MARQUEE_STORAGE_KEY = "jj-marquee";

export function isMarqueePaused(): boolean {
  return document.documentElement.dataset.marquee === "paused";
}

export function setMarqueePaused(paused: boolean): void {
  const root = document.documentElement;
  if (paused) root.dataset.marquee = "paused";
  else delete root.dataset.marquee;
  try {
    localStorage.setItem(MARQUEE_STORAGE_KEY, paused ? "paused" : "playing");
  } catch {
    // Storage can be blocked (private mode); the choice still applies on this page.
  }
}

/**
 * Wire every `button[data-marquee-toggle]` under `root`: click (or Enter/Space)
 * toggles pause, `aria-pressed` mirrors the paused state. Safe to call more than once.
 */
export function bindMarqueeToggles(root: Document | HTMLElement = document): void {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("button[data-marquee-toggle]"));
  const sync = () => {
    const paused = String(isMarqueePaused());
    buttons.forEach((b) => b.setAttribute("aria-pressed", paused));
  };
  for (const button of buttons) {
    if (button.dataset.marqueeBound) continue;
    button.dataset.marqueeBound = "true";
    button.addEventListener("click", () => {
      setMarqueePaused(!isMarqueePaused());
      sync();
    });
  }
  sync();
}
