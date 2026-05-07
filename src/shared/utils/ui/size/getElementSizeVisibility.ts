// Calcula o percentual de visibilidade de um elemento dentro do container (0 a 100)
export function getElementSizeVisibilityPercentage(
  element: HTMLElement,
  container: HTMLElement
): number {
  const elementRect = element.getBoundingClientRect();
  const containerRect = container.getBoundingClientRect();

  // Calcula a área visível do elemento
  const visibleTop = Math.max(elementRect.top, containerRect.top);
  const visibleBottom = Math.min(elementRect.bottom, containerRect.bottom);
  const visibleHeight = Math.max(0, visibleBottom - visibleTop);

  // Calcula o percentual
  const elementHeight = elementRect.height;
  if (elementHeight === 0) return 0;

  return (visibleHeight / elementHeight) * 100;
}