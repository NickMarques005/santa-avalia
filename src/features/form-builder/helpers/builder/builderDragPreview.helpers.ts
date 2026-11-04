import { FormContent, isFormQuestion } from "@/features/form/types/form-content.types";
import { FormSection } from "@/features/form/types/form.types";
import {
  FormBuilderDragPreviewItem,
  FormBuilderDragPreviewKind,
} from "@/features/form-builder/types/awareness.types";

// Rótulo curto pro card de preview no stack de drag remoto (Fase 3) — não
// precisa do texto completo, só o suficiente pra identificar o item.
function contentPreviewLabel(content: FormContent): string {
  switch (content.type) {
    case "question":
      return content.question || "Pergunta sem título";
    case "title-description":
      return content.title || "Título e descrição";
    case "image":
      return content.title || content.caption || "Imagem";
    case "video":
      return content.title || content.video?.caption || "Vídeo";
    default:
      return "Item";
  }
}

export function buildContentDragPreviewItem(
  content: FormContent,
): FormBuilderDragPreviewItem {
  return {
    id: content.id,
    kind: content.type as FormBuilderDragPreviewKind,
    label: contentPreviewLabel(content),
    fieldType: isFormQuestion(content) ? content.questionType : undefined,
  };
}

export function buildSectionDragPreviewItems(
  section: FormSection,
): FormBuilderDragPreviewItem[] {
  // Manda a lista completa (não trunca em 3 aqui) — quem decide quantos
  // cards mostrar e o "+N" de overflow é o componente visual
  // (RemoteDragStackOverlay), que precisa da contagem real pra acertar o
  // badge de overflow.
  if (section.content.length === 0) {
    // Seção vazia — nada de conteúdo pra empilhar, mostra a própria seção.
    return [
      {
        id: section.id,
        kind: "section",
        label: section.title || "Seção sem título",
      },
    ];
  }
  return section.content.map(buildContentDragPreviewItem);
}
