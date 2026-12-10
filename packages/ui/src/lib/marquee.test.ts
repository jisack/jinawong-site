import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MARQUEE_STORAGE_KEY, bindMarqueeToggles } from "./marquee";

function mount() {
  document.body.innerHTML = `<button type="button" data-marquee-toggle aria-pressed="false" aria-label="Pause tech stack scroll"></button>`;
  bindMarqueeToggles();
  return screen.getByRole("button", { name: "Pause tech stack scroll" });
}

afterEach(() => {
  delete document.documentElement.dataset.marquee;
  localStorage.clear();
  document.body.innerHTML = "";
});

test("toggles the paused state on click and remembers it", async () => {
  const button = mount();
  expect(button).toHaveAttribute("aria-pressed", "false");

  await userEvent.click(button);
  expect(button).toHaveAttribute("aria-pressed", "true");
  expect(document.documentElement.dataset.marquee).toBe("paused");
  expect(localStorage.getItem(MARQUEE_STORAGE_KEY)).toBe("paused");

  await userEvent.click(button);
  expect(button).toHaveAttribute("aria-pressed", "false");
  expect(document.documentElement.dataset.marquee).toBeUndefined();
  expect(localStorage.getItem(MARQUEE_STORAGE_KEY)).toBe("playing");
});

test("works from the keyboard", async () => {
  const button = mount();
  button.focus();
  await userEvent.keyboard("{Enter}");
  expect(button).toHaveAttribute("aria-pressed", "true");
  await userEvent.keyboard(" ");
  expect(button).toHaveAttribute("aria-pressed", "false");
});

test("reflects a state restored before binding", () => {
  document.documentElement.dataset.marquee = "paused";
  expect(mount()).toHaveAttribute("aria-pressed", "true");
});
