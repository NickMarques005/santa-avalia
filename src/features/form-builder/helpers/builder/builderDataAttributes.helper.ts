import type { BuilderItemType } from "@/features/form-builder/types/form-builder-selection.types";
import { DataAttributes } from "@/shared/types/ui/data.types";
import { createDataAttributes, findElementByMultipleDataAttributes, findElementsByDataAttribute, getDataAttributes } from "@/shared/utils/ui/data/dataAttributes";

export const BUILDER_DATA_ATTRIBUTES = {
  ITEM_ID: "data-builder-item-id",
  ITEM_TYPE: "data-builder-item-type",
  SECTION_ID: "data-builder-section-id",
  SCROLL_CONTAINER: "data-builder-scroll-container",
} as const;

/**
 * Interface para data attributes do builder
 */
export interface BuilderDataAttributes extends DataAttributes {
  "data-builder-item-id": string;
  "data-builder-item-type": BuilderItemType;
  "data-builder-section-id"?: string;
}

// Interface para data attributes do container de scroll
export interface BuilderScrollContainerAttributes extends DataAttributes {
  "data-builder-scroll-container": "true";
}

// Cria data attributes para o container de scroll do builder
export function createBuilderScrollContainerAttributes(): BuilderScrollContainerAttributes {
  return createDataAttributes({
    "data-builder-scroll-container": "true",
  });
}

// Cria data attributes para um item do builder
export function createBuilderDataAttributes(
  id: string,
  type: BuilderItemType,
  sectionId?: string
): BuilderDataAttributes {
  const attributes: BuilderDataAttributes = {
    "data-builder-item-id": id,
    "data-builder-item-type": type,
  };

  if (sectionId) {
    attributes["data-builder-section-id"] = sectionId;
  }

  return attributes;
}

// Cria data attributes para uma seção
export function createSectionDataAttributes(
  sectionId: string
): BuilderDataAttributes {
  return createBuilderDataAttributes(sectionId, "section");
}

// Cria data attributes para uma questão
export function createQuestionDataAttributes(
  questionId: string,
  sectionId: string
): BuilderDataAttributes {
  return createBuilderDataAttributes(questionId, "question", sectionId);
}

// Cria data attributes para um título-descrição
export function createTitleDescriptionDataAttributes(
  itemId: string,
  sectionId: string
): BuilderDataAttributes {
  return createBuilderDataAttributes(itemId, "title-description", sectionId);
}

// Cria data attributes para uma imagem
export function createImageDataAttributes(
  itemId: string,
  sectionId: string
): BuilderDataAttributes {
  return createBuilderDataAttributes(itemId, "image", sectionId);
}

// Extrai informações dos data attributes de um elemento do builder
export function extractBuilderDataAttributes(
  element: HTMLElement
): BuilderDataAttributes | null {
  const attributes = getDataAttributes(element, [
    "builder-item-id",
    "builder-item-type",
    "builder-section-id",
  ]);

  const id = attributes["builder-item-id"];
  const type = attributes["builder-item-type"] as BuilderItemType | null;

  if (!id || !type) {
    return null;
  }

  const result: BuilderDataAttributes = {
    "data-builder-item-id": id,
    "data-builder-item-type": type,
  };

  if (attributes["builder-section-id"]) {
    result["data-builder-section-id"] = attributes["builder-section-id"];
  }

  return result;
}

// Busca um elemento do builder por ID e tipo
export function findBuilderElement(
  id: string,
  type: BuilderItemType
): HTMLElement | null {
  return findElementByMultipleDataAttributes({
    "builder-item-id": id,
    "builder-item-type": type,
  });
}

// Busca todos os elementos de um tipo específico
export function findAllBuilderElements(type: BuilderItemType): HTMLElement[] {
  return findElementsByDataAttribute("builder-item-type", type);
}

// Busca todos os elementos de conteúdo de uma seção
export function findSectionContentElements(sectionId: string): HTMLElement[] {
  return findElementsByDataAttribute("builder-section-id", sectionId);
}

// Busca o container de scroll do builder
export function findBuilderScrollContainer(): HTMLElement | null {
  return findElementsByDataAttribute("builder-scroll-container", "true")[0] || null;
}

// Rola o container de scroll do builder até o item indicado ficar visível
export function scrollBuilderItemIntoView(
  id: string,
  type: BuilderItemType,
  options?: { block?: ScrollLogicalPosition; behavior?: ScrollBehavior }
): void {
  const element = findBuilderElement(id, type);
  element?.scrollIntoView({
    block: options?.block ?? "nearest",
    inline: "nearest",
    behavior: options?.behavior ?? "smooth",
  });
}