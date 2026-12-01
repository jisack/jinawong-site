import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { bindThemeToggles, getTheme, THEME_STORAGE_KEY } from "../../lib/theme";
import { ThemeToggle } from "./ThemeToggle";

describe("ThemeToggle", () => {
  it("defaults to dark when no theme has been chosen", () => {
    expect(getTheme()).toBe("dark");
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: "Dark theme" })).toHaveAttribute("aria-pressed", "true");
  });

  it("reflects an explicit light theme with aria-pressed", () => {
    document.documentElement.dataset.theme = "light";
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: "Dark theme" })).toHaveAttribute("aria-pressed", "false");
  });

  it("toggles html[data-theme] and persists the choice", async () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: "Dark theme" });
    await userEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(button).toHaveAttribute("aria-pressed", "true");
  });

  it("works as static markup wired by bindThemeToggles (no hydration)", async () => {
    document.body.innerHTML = '<button type="button" data-theme-toggle aria-label="Dark theme"></button>';
    bindThemeToggles();
    const button = screen.getByRole("button", { name: "Dark theme" });
    expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(button).toHaveAttribute("aria-pressed", "false");
  });
});
