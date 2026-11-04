import { useMemo } from "react";
import { FormWithSections } from "@/features/form-builder/types/form-builder-import.types";
import {
  FlatMappedForm,
  MappedFormImportableItem,
  MappedFormSection,
  MappedFormContent,
} from "../../types/builder-form-mapping.types";
import {
  createContentCompositeId,
  createSectionCompositeId,
} from "../../helpers/builder/builderFormMapping.helper";

/**
 * Hook para converter formulários em flat lists para renderização
 *
 * Estrutura da flat list:
 * - Cada formulário vira uma lista linear de itens
 * - Seções e conteúdos são mapeados com IDs compostos
 * - Facilita renderização e seleção de itens
 */
export const useFormFlatMapping = (forms: FormWithSections[]) => {
  // Mapeia cada formulário para sua flat list
  const mappedForms = useMemo<FlatMappedForm[]>(() => {
    return forms.map((form) => {
      const items: MappedFormImportableItem[] = [];
      let globalIndex = 0;

      // Ordena seções por order
      const sortedSections = [...form.sections].sort(
        (a, b) => a.order - b.order
      );

      sortedSections.forEach((section) => {
        // Adiciona a seção
        const sectionItem: MappedFormSection = {
          id: createSectionCompositeId(form.id, section.id),
          type: "section",
          formId: form.id,
          sectionId: section.id,
          index: globalIndex++,
          data: section,
        };
        items.push(sectionItem);

        // Ordena conteúdos da seção por order
        const sortedContent = [...section.content].sort(
          (a, b) => a.order - b.order
        );

        // Adiciona todo o conteúdo da seção
        sortedContent.forEach((content) => {
          const contentItem: MappedFormContent = {
            id: createContentCompositeId(form.id, section.id, content.id),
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
    });
  }, [forms]);

  // Lista completa de todos os itens de todos os formulários
  const allMappedItems = useMemo<MappedFormImportableItem[]>(() => {
    return mappedForms.flatMap((mappedForm) => mappedForm.items);
  }, [mappedForms]);

  // Helper: encontrar item por ID composto
  const findItemByCompositeId = (
    compositeId: string
  ): MappedFormImportableItem | null => {
    return allMappedItems.find((item) => item.id === compositeId) ?? null;
  };

  // Helper: encontrar todos os itens de um formulário
  const getItemsByFormId = (formId: string): MappedFormImportableItem[] => {
    return allMappedItems.filter((item) => item.formId === formId);
  };

  // Helper: encontrar todos os itens de uma seção
  const getItemsBySectionId = (
    formId: string,
    sectionId: string
  ): MappedFormImportableItem[] => {
    return allMappedItems.filter(
      (item) => item.formId === formId && item.sectionId === sectionId
    );
  };

  // Helper: contar questões de um formulário
  const countQuestionsByFormId = (formId: string): number => {
    return allMappedItems.filter(
      (item) =>
        item.type === "content" &&
        item.formId === formId &&
        item.contentType === "question"
    ).length;
  };

  // Helper: contar itens por tipo de conteúdo
  const countContentByType = (
    formId: string,
    contentType: "question" | "title-description" | "image" | "video"
  ): number => {
    return allMappedItems.filter(
      (item) =>
        item.type === "content" &&
        item.formId === formId &&
        item.contentType === contentType
    ).length;
  };

  return {
    mappedForms,
    allMappedItems,
    findItemByCompositeId,
    getItemsByFormId,
    getItemsBySectionId,
    countQuestionsByFormId,
    countContentByType,
  };
};