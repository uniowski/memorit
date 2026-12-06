export const triggerHaptic = (pattern: number | number[] = 20): boolean => {
  // The Web Vibration API is not supported by every mobile browser, including iOS Safari.
  if (
    typeof navigator === "undefined" ||
    typeof navigator.vibrate !== "function"
  ) {
    return false;
  }

  return navigator.vibrate(pattern);
};

export const triggerSuccessHaptic = (): boolean =>
  triggerHaptic([8, 65, 22, 20, 8, 50, 18]);

export const triggerFailureHaptic = (): boolean => triggerHaptic([25, 40, 25]);
