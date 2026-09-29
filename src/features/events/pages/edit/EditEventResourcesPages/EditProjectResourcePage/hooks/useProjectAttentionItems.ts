import { useMemo } from "react";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import type { ResourceAttentionItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { computeProjectAttentionMessages } from "../helpers/computeProjectAttentionMessages.helper";
import { getAttentionMessageText } from "@/shared/types/ui/attentionMessage.types";

// Sem endpoint de "issue"/diagnóstico no backend (mesmo gap já registrado
// pra Forms na Fase B) — deriva client-side o único sinal calculável sem
// N+1 queries por projeto: "não publicado e sem nenhum FormAssignment
// vinculado" (via Project.formIds, índice já sincronizado pelo backend,
// sem precisar consultar FormAssignment). Os outros 2 sinais do RDN (form
// vinculado não-published, soma de pesos != 100) exigem cruzar
// FormAssignment + status de cada form por projeto — caro demais pra
// calcular pra uma lista inteira só pro card da sidebar; esses 2 ficam
// resolvidos de verdade no gate do botão Publicar da página de detalhe
// (computeProjectPublishReadiness.helper.ts), que só olha 1 projeto por
// vez. Limitado às primeiras 25 entradas, mesmo critério de Forms.
export function useProjectAttentionItems(eventId: string | null): {
  items: ResourceAttentionItem[];
  isLoading: boolean;
} {
  const query = useListEventProjects({ eventId, limit: 25, sort: "recent" });

  const items = useMemo<ResourceAttentionItem[]>(() => {
    return (query.data?.data ?? [])
      .map((project) => ({
        project,
        messages: computeProjectAttentionMessages(project),
      }))
      .filter(({ messages }) => messages.length > 0)
      .map(({ project, messages }) => ({
        id: project.id,
        title: project.name,
        description: getAttentionMessageText(messages[0]),
        severity: "warning" as const,
        kind: "project" as const,
        avatarUrl: project.avatarUrl,
      }));
  }, [query.data]);

  return { items, isLoading: query.isLoading };
}

export default useProjectAttentionItems;
