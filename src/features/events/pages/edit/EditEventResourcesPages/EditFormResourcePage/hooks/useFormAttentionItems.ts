import { useMemo } from "react";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import type { ResourceAttentionItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { computeFormAttentionMessages } from "../helpers/computeFormAttentionMessages.helper";
import { getAttentionMessageText } from "@/shared/types/ui/attentionMessage.types";

// Sem endpoint de "issue"/diagnóstico no backend (ver
// progress/RDN-3B-forms-backend-requests.md seção 4) — deriva client-side os
// sinais calculáveis nesta fase (ver computeFormAttentionMessages.helper.ts):
// formulário publicado sem nenhuma seção, e formulário sem vínculo com
// projeto ainda não publicado. O segundo sinal só existe em formulários NÃO
// publicados, por isso a query não filtra mais por status — pega os 25 mais
// recentes independente do status, suficiente pro card da sidebar sem puxar
// a listagem inteira.
export function useFormAttentionItems(eventId: string | null): {
  items: ResourceAttentionItem[];
  isLoading: boolean;
} {
  const formsQuery = useListEventForms({ eventId, limit: 25 });

  const items = useMemo<ResourceAttentionItem[]>(() => {
    return (formsQuery.data?.data ?? [])
      .map((form) => ({ form, messages: computeFormAttentionMessages(form) }))
      .filter(({ messages }) => messages.length > 0)
      .map(({ form, messages }) => ({
        id: form.id,
        title: form.title,
        description: getAttentionMessageText(messages[0]),
        severity: "warning" as const,
        kind: "form" as const,
        avatarUrl: form.formSnapshotUrl,
      }));
  }, [formsQuery.data]);

  return { items, isLoading: formsQuery.isLoading };
}

export default useFormAttentionItems;
