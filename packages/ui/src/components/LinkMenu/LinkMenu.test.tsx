import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { bindLinkMenus } from "../../lib/theme";
import { LinkMenu } from "./LinkMenu";

const items = [
  { href: "https://github.com/jisack", label: "@jisack", note: "Main", rel: "me noopener" },
  { href: "https://github.com/0xTH0R", label: "@0xTH0R", note: "Secondary", rel: "me noopener" },
];

function setup() {
  const view = render(
    <>
      <LinkMenu label="GitHub" items={items} menuLabel="GitHub accounts" />
      <button type="button">Outside</button>
    </>,
  );
  bindLinkMenus(view.container);
  const trigger = view.container.querySelector("summary")!;
  const details = view.container.querySelector("details")!;
  return { trigger, details };
}

describe("LinkMenu", () => {
  it("renders closed, with the links in order and their rel", () => {
    const { details } = setup();
    expect(details.open).toBe(false);
    const links = screen.getAllByRole("link", { hidden: true });
    expect(links.map((l) => l.textContent)).toEqual(["@jisack·Main", "@0xTH0R·Secondary"]);
    expect(links[0]).toHaveAttribute("href", "https://github.com/jisack");
    expect(links[1]).toHaveAttribute("href", "https://github.com/0xTH0R");
    links.forEach((l) => expect(l).toHaveAttribute("rel", "me noopener"));
  });

  it("opens on click and lets Tab reach both links", async () => {
    const user = userEvent.setup();
    const { trigger, details } = setup();
    await user.click(trigger);
    expect(details.open).toBe(true);
    expect(screen.getByRole("list", { name: "GitHub accounts" })).toBeVisible();
    await user.tab();
    expect(screen.getByRole("link", { name: /@jisack/ })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("link", { name: /@0xTH0R/ })).toHaveFocus();
  });

  it("closes on Escape and returns focus to the trigger", async () => {
    const user = userEvent.setup();
    const { trigger, details } = setup();
    await user.click(trigger);
    await user.tab();
    await user.keyboard("{Escape}");
    expect(details.open).toBe(false);
    expect(trigger).toHaveFocus();
  });

  it("closes on a click outside", async () => {
    const user = userEvent.setup();
    const { trigger, details } = setup();
    await user.click(trigger);
    expect(details.open).toBe(true);
    await user.click(screen.getByRole("button", { name: "Outside" }));
    expect(details.open).toBe(false);
  });

  it("closes when focus leaves the menu", async () => {
    const user = userEvent.setup();
    const { trigger, details } = setup();
    await user.click(trigger);
    await user.tab();
    await user.tab();
    await user.tab();
    expect(screen.getByRole("button", { name: "Outside" })).toHaveFocus();
    expect(details.open).toBe(false);
  });
});
