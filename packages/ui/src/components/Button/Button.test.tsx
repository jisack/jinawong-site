import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { compile } from "sass";
import { Button } from "./Button";

describe("Button", () => {
  it("renders a button with type=button by default", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("type", "button");
  });

  it("renders a link when href is set", () => {
    render(<Button href="/resume.pdf">Resume</Button>);
    expect(screen.getByRole("link", { name: "Resume" })).toHaveAttribute("href", "/resume.pdf");
  });

  it("applies variant and size classes", () => {
    render(
      <Button variant="secondary" size="lg">
        Go
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button.className).toContain("secondary");
    expect(button.className).toContain("lg");
  });

  it("hides icons from assistive tech", () => {
    render(<Button leadingIcon={<svg data-testid="icon" />}>Email</Button>);
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByRole("button", { name: "Email" })).toBeInTheDocument();
  });

  it("calls onClick and respects disabled", async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Tap</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <Button onClick={onClick} disabled>
        Tap
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps the primary label readable when a page styles a:hover", () => {
    // jsdom can't hover, so :hover becomes a class of equal specificity and the real cascade runs.
    const { css } = compile("src/components/Button/Button.module.scss");
    const style = document.createElement("style");
    style.textContent = `a:hover { color: var(--jj-color-accent-hover); } ${css}`.replaceAll(":hover", ".is-hovered");
    document.head.append(style);
    render(
      <Button href="/work/" className="is-hovered">
        View work
      </Button>,
    );
    const { color } = getComputedStyle(screen.getByRole("link"));
    style.remove();
    expect(color).toBe("var(--jj-color-accent-contrast)");
  });
});
