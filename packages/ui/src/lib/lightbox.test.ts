import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { bindLightbox } from "./lightbox";

// jsdom may lack a modal <dialog>; a minimal stand-in keeps the test about our wiring.
beforeAll(() => {
  const proto = HTMLDialogElement.prototype;
  if (typeof proto.showModal === "function") return;
  proto.showModal = function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  proto.close = function (this: HTMLDialogElement) {
    this.removeAttribute("open");
    this.dispatchEvent(new Event("close"));
  };
});

function link(i: number, title: string, extra = "") {
  return `<a href="/${i}.webp" data-lightbox="g" data-lb-index="${i}" data-lb-title="${title}"
    data-lb-alt="Alt ${title}" data-lb-caption="Real UI · sample data" data-lb-webp="/${i}.webp" ${extra}>Open ${title}</a>`;
}

function mount() {
  document.body.innerHTML = `
    ${link(0, "Canvas", 'data-lb-webp-light="/0-light.webp"')}
    ${link(1, "Voice")}
    ${link(2, "Library")}
    <dialog aria-labelledby="lb-title">
      <p id="lb-title" data-lb-title></p><span data-lb-count></span>
      <picture><source type="image/avif" data-lb-source /><img data-lb-img alt="" /></picture>
      <p data-lb-caption></p>
      <button type="button" data-lb-prev>Previous image</button>
      <button type="button" data-lb-next>Next image</button>
      <button type="button" data-lb-close>Close</button>
    </dialog>`;
  const dialog = document.querySelector("dialog")!;
  expect(bindLightbox(dialog)).toBe(true);
  return dialog;
}

afterEach(() => {
  document.body.innerHTML = "";
  delete document.documentElement.dataset.theme;
});

test("opens on the clicked image and moves focus into the dialog", async () => {
  const dialog = mount();
  const opener = screen.getByRole("link", { name: "Open Voice" });
  await userEvent.click(opener);
  expect(dialog.open).toBe(true);
  expect(dialog.querySelector("img")).toHaveAttribute("alt", "Alt Voice");
  expect(dialog.querySelector("[data-lb-count]")).toHaveTextContent("2 / 3");
  expect(dialog.querySelector("[data-lb-caption]")).toHaveTextContent("Real UI · sample data");
  expect(screen.getByRole("button", { name: "Close", hidden: true })).toHaveFocus();
});

test("arrow keys and buttons step through the group and wrap", async () => {
  const dialog = mount();
  await userEvent.click(screen.getByRole("link", { name: "Open Canvas" }));
  await userEvent.keyboard("{ArrowRight}");
  expect(dialog.querySelector("[data-lb-title]")).toHaveTextContent("Voice");
  await userEvent.keyboard("{ArrowLeft}{ArrowLeft}");
  expect(dialog.querySelector("[data-lb-title]")).toHaveTextContent("Library");
  await userEvent.click(screen.getByRole("button", { name: "Next image", hidden: true }));
  expect(dialog.querySelector("[data-lb-title]")).toHaveTextContent("Canvas");
});

test("uses the light image in light theme", async () => {
  document.documentElement.dataset.theme = "light";
  const dialog = mount();
  await userEvent.click(screen.getByRole("link", { name: "Open Canvas" }));
  expect(dialog.querySelector("img")?.getAttribute("src")).toBe("/0-light.webp");
});

test("closing returns focus to the link that opened it", async () => {
  const dialog = mount();
  const opener = screen.getByRole("link", { name: "Open Library" });
  await userEvent.click(opener);
  await userEvent.click(screen.getByRole("button", { name: "Close", hidden: true }));
  expect(dialog.open).toBe(false);
  expect(opener).toHaveFocus();
});
