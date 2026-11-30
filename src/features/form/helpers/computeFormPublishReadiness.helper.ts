import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface FormPublishReadiness {
  canPublish: boolean;
  reason?: string;
}

// Replica client-side as regras reais de publishFormService no backend — só UX (desabilitar
// "Publicar" na linha e barrar a seleção da publicação em lote); o servidor revalida cada
// formulário e o erro real sempre aparece via toast em caso de 4xx:
// 1. Só publica `draft` (publicado/arquivado não — arquivado precisa ser restaurado antes).
// 2. Precisa de ao menos 1 seção.
export function computeFormPublishReadiness(
  form: Pick<EditFormItem, "status" | "sectionsCount">,
): FormPublishReadiness {
  if (form.status === "published") {
    return { canPublish: false, reason: "Este formulário já está publicado." };
  }
  if (form.status === "archived") {
    return {
      canPublish: false,
      reason: "Formulário arquivado — restaure para rascunho antes de publicar.",
    };
  }
  if (form.status === "closed") {
    return { canPublish: false, reason: "Formulário de evento encerrado não pode mais ser publicado." };
  }
  if ((form.sectionsCount ?? 0) === 0) {
    return { canPublish: false, reason: "Adicione ao menos uma seção para publicar." };
  }
  return { canPublish: true };
}

export default computeFormPublishReadiness;
