import { beforeEach, describe, expect, it, vi } from "vitest";
import { useStore } from "./store";

describe("saveGameStats", () => {
  beforeEach(() => {
    localStorage.clear();
    useStore.setState({
      level: 2,
      moves: 5,
      misses: 2,
      hits: 3,
      seconds: 12,
      minutes: 1,
      isPlayable: false,
      hasSavedStats: false,
    });
  });

  it.each(["{invalid", JSON.stringify({ not: "an array" })])(
    "replaces invalid stored data with the new result",
    (invalidStats) => {
      const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      localStorage.setItem("myMemoritStats", invalidStats);

      useStore.getState().saveGameStats();

      const savedStats = JSON.parse(
        localStorage.getItem("myMemoritStats") as string
      );
      expect(savedStats).toHaveLength(1);
      expect(savedStats[0]).toMatchObject({
        level: 2,
        moves: 5,
        misses: 2,
        hits: 3,
        seconds: 12,
        minutes: 1,
      });
      expect(errorSpy).toHaveBeenCalledOnce();
      errorSpy.mockRestore();
    }
  );

  it("keeps existing valid results when saving a new one", () => {
    const existingStats = [{ level: 1, date: "2026-01-01" }];
    localStorage.setItem("myMemoritStats", JSON.stringify(existingStats));

    useStore.getState().saveGameStats();

    const savedStats = JSON.parse(
      localStorage.getItem("myMemoritStats") as string
    );
    expect(savedStats).toHaveLength(2);
    expect(savedStats[0]).toEqual(existingStats[0]);
    expect(savedStats[1]).toMatchObject({ level: 2, moves: 5 });
  });
});
