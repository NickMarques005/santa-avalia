import { Form } from "@/features/form/types/form.types";
import {
  FlatMappedForm,
  MappedFormImportableItem,
  MappedFormSection,
  MappedFormContent,
} from "@/features/form-builder/types/builder-form-mapping.types";

// Helper para criar ID composto de seção
export const createSectionCompositeId = (
  formId: string,
  sectionId: string
): string => {
  return `form:${formId}:section:${sectionId}`;
};

// Helper para criar ID composto de conteúdo
export const createContentCompositeId = (
  formId: string,
  sectionId: string,
  contentId: string
): string => {
  return `form:${formId}:content:${sectionId}:${contentId}`;
};

// Helper para extrair IDs do ID composto
export const parseCompositeId = (
  compositeId: string
): {
  formId: string;
  type: "section" | "content";
  sectionId?: string;
  contentId?: string;
} | null => {
  const parts = compositeId.split(":");

  if (parts.length < 4) return null;

  const formId = parts[1];
  const type = parts[2] as "section" | "content";

  if (type === "section") {
    return {
      formId,
      type: "section",
      sectionId: parts[3],
    };
  }

  if (type === "content" && parts.length >= 5) {
    return {
      formId,
      type: "content",
      sectionId: parts[3],
      contentId: parts[4],
    };
  }

  return null;
};

/**
 * Mapeia um formulário para uma lista flat de itens importáveis
 */
export function mapFormToFlatList(form: Form): FlatMappedForm {
  const items: MappedFormImportableItem[] = [];
  let globalIndex = 0;

  // Itera por todas as seções
  form.sections.forEach((section) => {
    // Adiciona a seção
    const sectionItem: MappedFormSection = {
      id: `form:${form.id}:section:${section.id}`,
      type: "section",
      formId: form.id,
      sectionId: section.id,
      index: globalIndex++,
      data: section,
    };
    items.push(sectionItem);

    // Adiciona todo o conteúdo da seção
    section.content.forEach((content) => {
      const contentItem: MappedFormContent = {
        id: `form:${form.id}:section:${section.id}:content:${content.id}`,
        type: "content",
        contentType: content.type,
        formId: form.id,
        sectionId: section.id,
        contentId: content.id,
        index: globalIndex++,
        data: content,
      };
      items.push(contentItem);
    });
  });

  return {
    formId: form.id,
    formTitle: form.title,
    formType: form.type,
    items,
  };
}

/**
 * Mapeia múltiplos formulários para flat lists
 */
export function mapFormsToFlatLists(forms: Form[]): FlatMappedForm[] {
  return forms.map(mapFormToFlatList);
}

/**
 * Filtra itens por tipo
 */
export function filterItemsByType<T extends MappedFormImportableItem["type"]>(
  items: MappedFormImportableItem[],
  type: T
): Extract<MappedFormImportableItem, { type: T }>[] {
  return items.filter((item) => item.type === type) as Extract<
    MappedFormImportableItem,
    { type: T }
  >[];
}

/**
 * Obtém apenas as seções de uma flat list
 */
export function getSectionsFromFlatList(
  flatForm: FlatMappedForm
): MappedFormSection[] {
  return filterItemsByType(flatForm.items, "section");
}

/**
 * Obtém apenas o conteúdo de uma flat list
 */
export function getContentFromFlatList(
  flatForm: FlatMappedForm
): MappedFormContent[] {
  return filterItemsByType(flatForm.items, "content");
}

/**
 * Obtém o conteúdo de uma seção específica
 */
export function getContentFromSection(
  flatForm: FlatMappedForm,
  sectionId: string
): MappedFormContent[] {
  return getContentFromFlatList(flatForm).filter(
    (item) => item.sectionId === sectionId
  );
}
