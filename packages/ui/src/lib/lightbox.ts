// Framework-free lightbox for server-rendered image links (`a[data-lightbox]`).
// Without JS each link just opens the image file. With JS the click opens a native
// <dialog> (focus trap, Esc and top layer come from the browser), arrows step through
// the group, and focus returns to the link that opened it.
//
// Link attributes: data-lightbox="<group>", data-lb-index, data-lb-title, data-lb-alt,
// data-lb-caption, data-lb-webp / data-lb-avif, and optional data-lb-webp-light /
// data-lb-avif-light for images that follow the light theme.
// Dialog parts: [data-lb-img], [data-lb-source], [data-lb-title], [data-lb-caption],
// [data-lb-count], [data-lb-prev], [data-lb-next], [data-lb-close].

interface Item {
  title: string;
  alt: string;
  caption: string;
  webp: string;
  avif?: string;
  webpLight?: string;
  avifLight?: string;
}

function itemsFor(group: string, root: ParentNode): Item[] {
  const byIndex = new Map<number, Item>();
  root.querySelectorAll<HTMLAnchorElement>("a[data-lightbox]").forEach((a) => {
    if (a.dataset.lightbox !== group) return;
    const i = Number(a.dataset.lbIndex ?? 0);
    if (byIndex.has(i)) return;
    byIndex.set(i, {
      title: a.dataset.lbTitle ?? "",
      alt: a.dataset.lbAlt ?? "",
      caption: a.dataset.lbCaption ?? "",
      webp: a.dataset.lbWebp ?? a.href,
      avif: a.dataset.lbAvif,
      webpLight: a.dataset.lbWebpLight,
      avifLight: a.dataset.lbAvifLight,
    });
  });
  return [...byIndex.entries()].sort((x, y) => x[0] - y[0]).map(([, item]) => item);
}

/**
 * Wire every `a[data-lightbox]` under `root` to `dialog`. Safe to call more than once.
 * Returns false (and leaves links as plain links) when the browser has no <dialog>.
 */
export function bindLightbox(dialog: HTMLDialogElement | null, root: ParentNode = document): boolean {
  if (!dialog || typeof dialog.showModal !== "function") return false;
  const part = <T extends Element>(name: string) => dialog.querySelector<T>(`[data-lb-${name}]`);
  const img = part<HTMLImageElement>("img");
  const source = part<HTMLSourceElement>("source");
  const title = part<HTMLElement>("title");
  const caption = part<HTMLElement>("caption");
  const count = part<HTMLElement>("count");
  const prev = part<HTMLButtonElement>("prev");
  const next = part<HTMLButtonElement>("next");
  const close = part<HTMLButtonElement>("close");
  if (!img) return false;

  let items: Item[] = [];
  let current = 0;
  let opener: HTMLElement | null = null;

  const show = (i: number) => {
    current = (i + items.length) % items.length;
    const it = items[current]!;
    const light = document.documentElement.dataset.theme === "light";
    const webp = (light && it.webpLight) || it.webp;
    const avif = (light && it.avifLight) || it.avif;
    if (source) {
      if (avif) source.srcset = avif;
      else source.removeAttribute("srcset");
    }
    img.src = webp;
    img.alt = it.alt;
    if (title) title.textContent = it.title;
    if (caption) caption.textContent = it.caption;
    if (count) count.textContent = `${current + 1} / ${items.length}`;
    const many = items.length > 1;
    if (prev) prev.hidden = !many;
    if (next) next.hidden = !many;
  };

  if (!dialog.dataset.lbBound) {
    dialog.dataset.lbBound = "true";
    prev?.addEventListener("click", () => show(current - 1));
    next?.addEventListener("click", () => show(current + 1));
    close?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", (e) => {
      if (items.length < 2) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        show(current + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        show(current - 1);
      }
    });
    // A click on the backdrop (the dialog box itself, outside its content) closes it.
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      opener?.focus();
      opener = null;
    });
  }

  root.querySelectorAll<HTMLAnchorElement>("a[data-lightbox]").forEach((a) => {
    if (a.dataset.lbBound) return;
    a.dataset.lbBound = "true";
    a.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      items = itemsFor(a.dataset.lightbox ?? "", root);
      if (items.length === 0) return;
      opener = a;
      show(Number(a.dataset.lbIndex ?? 0));
      dialog.showModal();
      close?.focus();
    });
  });
  return true;
}
