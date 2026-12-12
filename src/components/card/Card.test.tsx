import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Card from "./Card";

const { handleCover, triggerFailureHaptic } = vi.hoisted(() => ({
  handleCover: vi.fn(),
  triggerFailureHaptic: vi.fn(),
}));

vi.mock("../../store", () => ({
  useStore: (selector: (store: { handleCover: typeof handleCover }) => unknown) =>
    selector({ handleCover }),
}));

vi.mock("../../utils/haptics", () => ({
  triggerFailureHaptic,
}));

describe("Card", () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    handleCover.mockClear();
    triggerFailureHaptic.mockClear();
  });

  it("sends a hidden card selection to the store", () => {
    render(
      <Card
        content="🍎"
        pair="one"
        isFrontFaced={false}
        isMatched={false}
      />
    );

    fireEvent.click(screen.getByText("?").parentElement!.parentElement!);

    expect(handleCover).toHaveBeenCalledWith("🍎", "one");
    expect(triggerFailureHaptic).not.toHaveBeenCalled();
  });

  it("does not select a revealed card and triggers failure feedback", () => {
    render(
      <Card
        content="🍎"
        pair="one"
        isFrontFaced={true}
        isMatched={false}
      />
    );

    fireEvent.click(screen.getByText("🍎").parentElement!.parentElement!);

    expect(handleCover).not.toHaveBeenCalled();
    expect(triggerFailureHaptic).toHaveBeenCalledOnce();
  });
});
