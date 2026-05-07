import { DataAttributes } from "@/shared/types/ui/data.types";

// Cria data attributes de forma type-safe
export function createDataAttributes<T extends DataAttributes>(
  attributes: T
): T {
  return attributes;
}

// Extrai valor de um data attribute de um elemento
export function getDataAttribute(
  element: HTMLElement,
  attributeName: string
): string | null {
  const attr = attributeName.startsWith("data-")
    ? attributeName
    : `data-${attributeName}`;
  return element.getAttribute(attr);
}

// Extrai múltiplos data attributes de um elemento
export function getDataAttributes(
  element: HTMLElement,
  attributeNames: string[]
): Record<string, string | null> {
  return attributeNames.reduce((acc, name) => {
    acc[name] = getDataAttribute(element, name);
    return acc;
  }, {} as Record<string, string | null>);
}

// Busca elemento por data attribute
export function findElementByDataAttribute(
  attributeName: string,
  value: string,
  container?: HTMLElement | Document
): HTMLElement | null {
  const attr = attributeName.startsWith("data-")
    ? attributeName
    : `data-${attributeName}`;
  const selector = `[${attr}="${value}"]`;
  return (container || document).querySelector(selector);
}

// Busca elementos por data attribute
export function findElementsByDataAttribute(
  attributeName: string,
  value?: string,
  container?: HTMLElement | Document
): HTMLElement[] {
  const attr = attributeName.startsWith("data-")
    ? attributeName
    : `data-${attributeName}`;
  const selector = value ? `[${attr}="${value}"]` : `[${attr}]`;
  return Array.from((container || document).querySelectorAll(selector));
}

// Busca elemento por múltiplos data attributes
export function findElementByMultipleDataAttributes(
  attributes: Record<string, string>,
  container?: HTMLElement | Document
): HTMLElement | null {
  const selectors = Object.entries(attributes).map(([key, value]) => {
    const attr = key.startsWith("data-") ? key : `data-${key}`;
    return `[${attr}="${value}"]`;
  });
  const selector = selectors.join("");
  return (container || document).querySelector(selector);
}

// Verifica se elemento possui data attribute
export function hasDataAttribute(
  element: HTMLElement,
  attributeName: string
): boolean {
  const attr = attributeName.startsWith("data-")
    ? attributeName
    : `data-${attributeName}`;
  return element.hasAttribute(attr);
}

// Verifica se elemento possui data attribute com valor específico
export function hasDataAttributeValue(
  element: HTMLElement,
  attributeName: string,
  value: string
): boolean {
  return getDataAttribute(element, attributeName) === value;
}