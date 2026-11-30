import { useCallback, useMemo } from "react";
import { useListAllEventFormAssignments } from "@/features/form/services/form-assignment/useListAllEventFormAssignments";
import {
  computeProjectPublishReadiness,
  type ProjectPublishReadiness,
} from "@/features/projects/helpers/computeProjectPublishReadiness.helper";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import type { FormStatus } from "@/shared/types/form/form.types";

interface PublishabilityProject {
  isPublished: boolean;
  formIds?: string[];
}

export interface UseEventProjectsPublishabilityReturn {
  /** Vínculos do evento já carregados — antes disso só dá para usar a checagem leve (formIds). */
  isReady: boolean;
  getReadiness: (project: PublishabilityProject & { id: string }) => ProjectPublishReadiness;
}

// "Pode publicar este projeto?" para a LISTA de projetos, sem N chamadas por projeto: usa a listagem
// event-wide de vínculos (uma query), que já traz o status do formulário (`formStatus`), o peso, o
// modo de acesso e os avaliadores de cada vínculo — tudo que as regras de publishProjectService
// (+ a defesa de "restrito sem avaliador") precisam. Antes a linha só olhava `formCount`, campo que o
// backend nunca preenche → todo projeto aparecia como "sem formulário vinculado".
// Só UX: o backend revalida cada projeto ao publicar (unitário ou em lote).
export function useEventProjectsPublishability(
  eventId: string | null,
): UseEventProjectsPublishabilityReturn {
  const assignmentsQuery = useListAllEventFormAssignments(eventId);
  const assignments = assignmentsQuery.data;

  const { byProject, formStatusById } = useMemo(() => {
    const byProject = new Map<string, SessionFormAssignmentItem[]>();
    const formStatusById = new Map<string, FormStatus>();
    for (const assignment of assignments ?? []) {
      const list = byProject.get(assignment.projectId);
      if (list) list.push(assignment);
      else byProject.set(assignment.projectId, [assignment]);
      if (assignment.formStatus) formStatusById.set(assignment.formId, assignment.formStatus);
    }
    return { byProject, formStatusById };
  }, [assignments]);

  const isReady = assignmentsQuery.isSuccess;

  const getReadiness = useCallback(
    (project: PublishabilityProject & { id: string }): ProjectPublishReadiness => {
      if (project.isPublished) return { canPublish: true };

      if (!isReady) {
        // Enquanto os vínculos não chegam, só a regra 1 (há vínculo) dá para saber pelo item da lista.
        return (project.formIds?.length ?? 0) > 0
          ? { canPublish: true }
          : { canPublish: false, reason: "Vincule ao menos um formulário para publicar." };
      }

      return computeProjectPublishReadiness(byProject.get(project.id) ?? [], formStatusById);
    },
    [isReady, byProject, formStatusById],
  );

  return { isReady, getReadiness };
}

export default useEventProjectsPublishability;
