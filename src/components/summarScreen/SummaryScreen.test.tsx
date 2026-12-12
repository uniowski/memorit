import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SummaryScreen from "./SummaryScreen";

const mockedStore = vi.hoisted(() => ({
  level: 6,
  setLevel: vi.fn(),
  saveGameStats: vi.fn(),
}));

vi.mock("../../store", () => ({
  useStore: (selector: (store: typeof mockedStore) => unknown) =>
    selector(mockedStore),
}));

vi.mock("../gameStats/GameStats", () => ({
  default: () => <div>Game statistics</div>,
}));

describe("SummaryScreen", () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    mockedStore.setLevel.mockClear();
    mockedStore.saveGameStats.mockClear();
  });

  it("shows the game summary and saves its statistics on mount", () => {
    render(<SummaryScreen />);

    expect(screen.getByText("Game Over")).toBeTruthy();
    expect(screen.getByText("Game statistics")).toBeTruthy();
    expect(mockedStore.saveGameStats).toHaveBeenCalledOnce();
  });

  it("restarts the game at the current level", () => {
    render(<SummaryScreen />);

    fireEvent.click(screen.getByRole("button", { name: "Play Again" }));

    expect(mockedStore.setLevel).toHaveBeenCalledWith(6);
  });
});
