import { useMemo } from "react";
import { useListProjectFormAssignments } from "@/features/form/services/form-assignment/useListProjectFormAssignments.api";
import { useListEventForms } from "@/features/form/services/useListEventForms.api";
import {
  computeProjectPublishReadiness,
  ProjectPublishReadiness,
} from "@/features/projects/helpers/computeProjectPublishReadiness.helper";
import type { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";

export interface UseProjectPublishReadinessParams {
  eventId: string | null;
  projectId?: string;
  enabled?: boolean;
}

// Validação básica de "pode publicar esse projeto": pelo menos 1 formulário
// vinculado (disciplina é opcional) e todos os formulários vinculados
// precisam estar publicados. Usado tanto pra habilitar/ocultar a ação
// "Publicar" (dropdown de linha e botão de publicar) quanto pro tooltip de
// motivo — nunca fonte de verdade, o backend valida de novo (ver
// computeProjectPublishReadiness.helper).
export function useProjectPublishReadiness({
  eventId,
  projectId,
  enabled = true,
}: UseProjectPublishReadinessParams): ProjectPublishReadiness & { isLoading: boolean } {
  const assignmentsQuery = useListProjectFormAssignments(eventId, projectId, {
    enabled: enabled && !!eventId && !!projectId,
  });
  const assignments = useMemo(() => assignmentsQuery.data ?? [], [assignmentsQuery.data]);

  const formsQuery = useListEventForms({ eventId, limit: 200 });
  const formStatusById = useMemo(() => {
    const map = new Map<string, EditFormItem["status"]>();
    (formsQuery.data?.data ?? []).forEach((f) => map.set(f.id, f.status));
    return map;
  }, [formsQuery.data]);

  const readiness = useMemo(
    () => computeProjectPublishReadiness(assignments, formStatusById),
    [assignments, formStatusById],
  );

  return {
    ...readiness,
    isLoading: assignmentsQuery.isLoading || formsQuery.isLoading,
  };
}

export default useProjectPublishReadiness;
