import { BuilderDragParsedId } from "@/features/form-builder/types/builder-drag.types";

/**
 * Parseia IDs compostos do builder para extrair tipo e metadados
 *
 * Formatos suportados:
 * - "toolbox:fieldType" - drag de novo campo
 * - "section:sectionId" - drag de seção (header)
 * - "section-footer:sectionId" - footer da seção
 * - "content:sectionId:contentId" - drag de conteúdo
 * - "section-empty:sectionId" - droppable de seção vazia
 * - "section-append:sectionId" - append ao final de seção específica
 */
export const parseBuilderDragId = (id: string): BuilderDragParsedId => {
  const parts = id.split(":");

  if (parts.length < 2) return null;

  const [type, ...rest] = parts;

  switch (type) {
    case "toolbox":
      return { type: "toolbox", fieldType: rest[0] };

    case "section":
      return { type: "section", sectionId: rest[0] };

    case "section-footer":
      return { type: "section-footer", sectionId: rest[0] };

    case "content":
      if (rest.length < 2) return null;
      return { type: "content", sectionId: rest[0], contentId: rest[1] };

    case "section-empty":
      return { type: "section-empty", sectionId: rest[0] };

    case "section-append":
      return { type: "section-append", sectionId: rest[0] };

    default:
      return null;
  }
};