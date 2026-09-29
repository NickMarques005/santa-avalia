import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";

// `event.projectIds` (array bruto no documento do evento) nunca é escrito
// pelo frontend ao criar/excluir projetos — a criação passa pelos
// PROJECT_ENDPOINTS, sem sincronizar esse array de volta no evento. Fica
// sempre defasado (tipicamente vazio). Aqui usamos a listagem real de
// projetos do evento (já paginada) só pra ler o total, sem baixar a lista
// inteira — mesma fonte de verdade usada em useEventPublishReadiness.
export function useEventProjectCount(eventId?: string | null) {
  const query = useListEventProjects({
    eventId: eventId ?? null,
    limit: 1,
    enabled: !!eventId,
  });

  return {
    count: query.data?.total ?? 0,
    isLoading: query.isLoading,
  };
}

export default useEventProjectCount;
