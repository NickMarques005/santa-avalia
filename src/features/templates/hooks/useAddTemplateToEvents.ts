import { useCallback, useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useApplyDisciplineTemplate } from "@/features/disciplines/services/useApplyDisciplineTemplate.api";
import { useMyEventsSearch } from "@/features/events/hooks/useMyEventsSearch";
import { useSelectEvents } from "@/features/events/hooks/useSelectEvents";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseAddTemplateToEventsParams {
  template: TemplateDiscipline | null;
  onDone: () => void;
}

// Sem endpoint de aplicar-a-vários-eventos no backend — chama
// POST events/:eventId/disciplines/apply-template uma vez por evento
// selecionado via Promise.allSettled, mesmo padrão de partial-success de
// useEventDisciplineActions.handleDeleteManyDisciplines.
export function useAddTemplateToEvents({
  template,
  onDone,
}: UseAddTemplateToEventsParams) {
  const { success, error } = useRequestToast();
  const applyMutation = useApplyDisciplineTemplate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const search = useMyEventsSearch({ limit: 12 });

  const submitToEvents = useCallback(
    async (eventIds: string[]) => {
      if (!template || eventIds.length === 0) return;
      setIsSubmitting(true);
      try {
        const results = await Promise.allSettled(
          eventIds.map((eventId) =>
            applyMutation.mutateAsync({ eventId, templateId: template.id }),
          ),
        );
        const succeededCount = results.filter(
          (r) => r.status === "fulfilled",
        ).length;
        const failedCount = results.length - succeededCount;

        if (succeededCount > 0) {
          success(
            `Disciplina "${template.name}" adicionada a ${succeededCount} evento${succeededCount === 1 ? "" : "s"}.`,
            "Disciplina adicionada com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === results.length
              ? extractErrorMessage(
                  (results.find((r) => r.status === "rejected") as PromiseRejectedResult | undefined)?.reason,
                  "Não foi possível adicionar a disciplina aos eventos selecionados.",
                )
              : `${failedCount} evento${failedCount === 1 ? "" : "s"} não puderam receber a disciplina.`,
          );
        }

        if (succeededCount > 0) onDone();
      } finally {
        setIsSubmitting(false);
      }
    },
    [template, applyMutation, success, error, onDone],
  );

  const selection = useSelectEvents({
    events: search.events,
    onCommit: submitToEvents,
  });

  return {
    ...search,
    ...selection,
    isSubmitting,
  } as const;
}

export default useAddTemplateToEvents;
