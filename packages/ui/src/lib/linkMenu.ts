// Framework-free behaviour for server-rendered LinkMenu (<details data-link-menu>).
// <details> already opens/closes on click, Enter and Space; this adds the rest.

const boundDocs = new WeakSet<Document>();

/**
 * Wire every `details[data-link-menu]` under `root`:
 * - Esc closes the open menu and returns focus to its trigger;
 * - a click/tap outside, or focus moving out, closes it;
 * - opening one menu closes the others;
 * - the panel flips to right-aligned when it would overflow the viewport.
 * Safe to call more than once.
 */
export function bindLinkMenus(root: Document | HTMLElement = document): void {
  const menus = Array.from(root.querySelectorAll<HTMLDetailsElement>("details[data-link-menu]"));
  for (const menu of menus) {
    if (menu.dataset.linkMenuBound) continue;
    menu.dataset.linkMenuBound = "true";
    const summary = menu.querySelector("summary");

    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      const doc = menu.ownerDocument;
      doc.querySelectorAll<HTMLDetailsElement>("details[data-link-menu][open]").forEach((other) => {
        if (other !== menu) other.open = false;
      });
      placePanel(menu);
    });

    menu.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !menu.open) return;
      event.preventDefault();
      menu.open = false;
      summary?.focus();
    });

    menu.addEventListener("focusout", (event) => {
      const next = event.relatedTarget;
      if (menu.open && next instanceof Node && !menu.contains(next)) menu.open = false;
    });
  }

  const doc = root instanceof Document ? root : root.ownerDocument;
  if (boundDocs.has(doc)) return;
  boundDocs.add(doc);
  doc.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    doc.querySelectorAll<HTMLDetailsElement>("details[data-link-menu][open]").forEach((menu) => {
      if (!menu.contains(target)) menu.open = false;
    });
  });
}

function placePanel(menu: HTMLDetailsElement): void {
  const panel = menu.querySelector<HTMLElement>("[data-link-menu-panel]");
  if (!panel) return;
  delete menu.dataset.align;
  const viewport = document.documentElement.clientWidth;
  if (panel.getBoundingClientRect().right > viewport) menu.dataset.align = "end";
}
