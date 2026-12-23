import type { Meta, StoryObj } from "@storybook/react-vite";
import { Timeline } from "./Timeline";

const meta = {
  title: "Components/Timeline",
  component: Timeline,
  args: {
    items: [
      { period: "May 2022 – Present", title: "Senior Full-Stack Engineer", org: "Crown Labs", current: true },
      {
        period: "Mar 2017 – Mar 2022",
        title: "Web Developer → Senior Web Developer",
        org: "20Scoops CNX",
        orgNote: "Chiang Mai",
      },
    ],
  },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
