import { useGetEventFormById } from "@/features/form/services/useGetEventFormById.api";
import { EditFormDetail } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

interface UseFormDetailResult {
  form: EditFormDetail | null;
  isLoading: boolean;
  isNotFound: boolean;
}

// Resolve o formulário pelo :formId da rota via GET
// events/:eventId/forms/:formId. "Projetos vinculados" não vem embutido
// aqui — EditFormDetailPage resolve por conta própria via
// useListFormProjectAssignments + useListEventProjects({ids}), mesmo
// padrão usado por EditProjectDetailPage pras disciplinas/forms do projeto.
export function useFormDetail(eventId: string | null, formId?: string): UseFormDetailResult {
  const query = useGetEventFormById(eventId, formId);

  return {
    form: query.data ?? null,
    isLoading: query.isLoading,
    isNotFound: !query.isLoading && (query.isError || !query.data),
  };
}

export default useFormDetail;
