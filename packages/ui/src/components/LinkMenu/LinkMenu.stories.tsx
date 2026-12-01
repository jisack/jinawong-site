import type { Meta, StoryObj } from "@storybook/react-vite";
import { LinkMenu } from "./LinkMenu";

const meta = {
  title: "Components/LinkMenu",
  component: LinkMenu,
  parameters: {
    docs: {
      description: {
        component:
          "A `<details>` disclosure of links. Works without JavaScript; `bindLinkMenus()` adds Esc and click-outside closing.",
      },
    },
  },
  args: {
    label: "GitHub",
    menuLabel: "GitHub accounts",
    items: [
      { href: "https://github.com/jisack", label: "@jisack", note: "Main", rel: "me noopener" },
      { href: "https://github.com/0xTH0R", label: "@0xTH0R", note: "Secondary", rel: "me noopener" },
    ],
  },
} satisfies Meta<typeof LinkMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = {};
export const Secondary: Story = { args: { variant: "secondary", size: "lg" } };
