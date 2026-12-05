import type { Meta, StoryObj } from "@storybook/react-vite";
import { MetricStat } from "./MetricStat";

const meta = {
  title: "Components/MetricStat",
  component: MetricStat,
  args: { value: "10+", label: "years shipping web products" },
} satisfies Meta<typeof MetricStat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithHint: Story = { args: { value: "Top 3", label: "contributor", hint: "GetPod monorepo" } };

export const Row: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
      <MetricStat value="10+" label="years shipping web products" />
      <MetricStat value="Top 3" label="contributor to the GetPod monorepo" />
      <MetricStat value="Main" label="contributor to the desktop app" />
    </div>
  ),
};
