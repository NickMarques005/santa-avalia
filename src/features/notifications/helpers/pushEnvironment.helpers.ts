/** iPhone/iPad (inclui iPadOS 13+, que se identifica como "MacIntel" com touch). */
export const isIosDevice = (): boolean => {
  if (typeof navigator === "undefined") return false;
  const isClassicIos = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isIpadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return isClassicIos || isIpadOs;
};

/** App aberto pela Tela de Início (PWA instalado) — no iOS é o único cenário em que Web Push existe. */
export const isStandaloneDisplayMode = (): boolean => {
  if (typeof window === "undefined") return false;
  const isStandaloneMedia = window.matchMedia?.("(display-mode: standalone)").matches ?? false;
  // `navigator.standalone` é uma propriedade proprietária do Safari iOS.
  const isIosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return isStandaloneMedia || isIosStandalone;
};
