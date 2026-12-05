import { render, screen } from "@testing-library/react";
import { MetricStat } from "./MetricStat";

describe("MetricStat", () => {
  it("renders value, label and hint", () => {
    render(<MetricStat value="10+" label="years shipping web products" hint="Since 2016" />);
    expect(screen.getByText("10+")).toBeInTheDocument();
    expect(screen.getByText("years shipping web products")).toBeInTheDocument();
    expect(screen.getByText("Since 2016")).toBeInTheDocument();
  });

  it("omits the hint when not provided", () => {
    const { container } = render(<MetricStat value="Top 3" label="contributor" />);
    expect(container.querySelectorAll("p")).toHaveLength(2);
  });
});
