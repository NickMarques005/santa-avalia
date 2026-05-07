export const isTouchDevice = (): boolean => {
  if (typeof window === 'undefined') return false;

  const hasTouchSupport =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    (navigator as any).msMaxTouchPoints > 0;

  const isSmallScreen = window.innerWidth <= 1024;

  return hasTouchSupport && isSmallScreen;
};