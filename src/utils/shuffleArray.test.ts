import { afterEach, describe, expect, it, vi } from "vitest";
import { shuffleArray } from "./shuffleArray";

describe("shuffleArray", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("shuffles in place using the Fisher-Yates swaps", () => {
    const values = [1, 2, 3, 4];
    vi.spyOn(Math, "random")
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(0);

    const result = shuffleArray(values);

    expect(result).toBe(values);
    expect(result).toEqual([2, 3, 4, 1]);
    expect(Math.random).toHaveBeenCalledTimes(3);
  });

  it("leaves empty and single-item arrays unchanged", () => {
    const empty: number[] = [];
    const single = [1];
    const random = vi.spyOn(Math, "random");

    expect(shuffleArray(empty)).toBe(empty);
    expect(shuffleArray(single)).toBe(single);
    expect(random).not.toHaveBeenCalled();
  });
});
