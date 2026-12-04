import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TraceWindow from "./TraceWindow";

it("navigates supplied steps and resets", async () => {
  const user = userEvent.setup();

  render(
    <TraceWindow
      title="Example trace"
      steps={["First", "Second", "Third"]}
      renderStep={(step) => <p>{step}</p>}
    />,
  );

  expect(screen.getByText("First")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText("Second")).toBeInTheDocument();
  expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByText("Third")).toBeInTheDocument();
  expect(screen.getByText("Step 3 of 3")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();

  await user.click(screen.getByRole("button", { name: "Previous" }));
  expect(screen.getByText("Second")).toBeInTheDocument();
  expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Reset" }));
  expect(screen.getByText("First")).toBeInTheDocument();
  expect(screen.getByText("Step 1 of 3")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
});

it("shows an empty state when there are no steps", () => {
  render(
    <TraceWindow
      title="Empty trace"
      steps={[]}
      renderStep={() => <p>Unexpected step</p>}
    />,
  );

  expect(screen.getByText("No steps recorded yet.")).toBeInTheDocument();
  expect(screen.getByText("Step 0 of 0")).toBeInTheDocument();
  expect(screen.queryByText("Unexpected step")).not.toBeInTheDocument();
  expect(screen.queryAllByRole("button")).toHaveLength(0);
});

describe("automatic playback controls", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("plays, pauses, and resumes through the visible controls", () => {
    render(
      <TraceWindow
        title="Example trace"
        steps={["First", "Second", "Third"]}
        renderStep={(step) => <p>{step}</p>}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Play" }));

    expect(screen.getByRole("button", { name: "Pause" })).toBeEnabled();
    expect(screen.getByText("Step 1 of 3")).toHaveAttribute("aria-live", "off");

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByText("Second")).toBeInTheDocument();
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Pause" }));

    expect(screen.getByRole("button", { name: "Play" })).toBeEnabled();
    expect(screen.getByText("Step 2 of 3")).toHaveAttribute(
      "aria-live",
      "polite",
    );

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.getByText("Second")).toBeInTheDocument();
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Play" }));

    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(screen.getByText("Third")).toBeInTheDocument();
    expect(screen.getByText("Step 3 of 3")).toHaveAttribute(
      "aria-live",
      "polite",
    );
    expect(screen.getByRole("button", { name: "Play" })).toBeDisabled();
    expect(
      screen.queryByRole("button", { name: "Pause" }),
    ).not.toBeInTheDocument();
  });

  it("changes the playback delay through the speed selector", () => {
    render(
      <TraceWindow
        title="Example trace"
        steps={["First", "Second", "Third"]}
        renderStep={(step) => <p>{step}</p>}
      />,
    );

    const speedSelector = screen.getByRole("combobox", { name: "Speed" });
    expect(speedSelector).toHaveValue("1");

    fireEvent.click(screen.getByRole("button", { name: "Play" }));

    act(() => {
      vi.advanceTimersByTime(100);
    });

    fireEvent.change(speedSelector, { target: { value: "2" } });

    expect(speedSelector).toHaveValue("2");
    expect(screen.getByRole("button", { name: "Pause" })).toBeEnabled();

    act(() => {
      vi.advanceTimersByTime(249);
    });

    expect(screen.getByText("First")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.getByText("Second")).toBeInTheDocument();
    expect(screen.getByText("Step 2 of 3")).toBeInTheDocument();

    fireEvent.change(speedSelector, { target: { value: "0.5" } });

    expect(speedSelector).toHaveValue("0.5");

    act(() => {
      vi.advanceTimersByTime(999);
    });

    expect(screen.getByText("Second")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.getByText("Third")).toBeInTheDocument();
    expect(screen.getByText("Step 3 of 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Play" })).toBeDisabled();
  });
});
