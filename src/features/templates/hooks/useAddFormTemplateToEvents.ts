import { useCallback, useState } from "react";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useCreateEventFormFromTemplate } from "@/features/form/services/useCreateEventFormFromTemplate.api";
import { useMyEventsSearch } from "@/features/events/hooks/useMyEventsSearch";
import { useSelectEvents } from "@/features/events/hooks/useSelectEvents";
import { FormTemplate } from "@/features/templates/types/template-form.types";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseAddFormTemplateToEventsParams {
  template: FormTemplate | null;
  onDone: () => void;
}

// Mesmo padrão de useAddTemplateToEvents (disciplina): sem endpoint de
// aplicar-a-vários-eventos no backend, chama
// POST events/:eventId/forms/apply-template uma vez por evento selecionado
// via Promise.allSettled. Diferença: aqui cada chamada cria um formulário
// novo no evento (não só uma associação), por isso sem navegação pro form
// builder no sucesso — com N eventos selecionados não há "o" formulário
// criado pra abrir, só um toast de resumo (mesmo raciocínio).
export function useAddFormTemplateToEvents({
  template,
  onDone,
}: UseAddFormTemplateToEventsParams) {
  const { success, error } = useRequestToast();
  const applyMutation = useCreateEventFormFromTemplate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const search = useMyEventsSearch({ limit: 12 });

  const submitToEvents = useCallback(
    async (eventIds: string[]) => {
      if (!template || eventIds.length === 0) return;
      setIsSubmitting(true);
      try {
        const results = await Promise.allSettled(
          eventIds.map((eventId) =>
            applyMutation.mutateAsync({
              eventId,
              payload: { templateId: template.id },
            }),
          ),
        );
        const succeededCount = results.filter(
          (r) => r.status === "fulfilled",
        ).length;
        const failedCount = results.length - succeededCount;

        if (succeededCount > 0) {
          success(
            `O formulário "${template.title}" foi criado em ${succeededCount} evento${succeededCount === 1 ? "" : "s"}.`,
            "Formulário criado com sucesso",
          );
        }
        if (failedCount > 0) {
          error(
            failedCount === results.length
              ? extractErrorMessage(
                  (results.find((r) => r.status === "rejected") as PromiseRejectedResult | undefined)?.reason,
                  "Não foi possível criar o formulário nos eventos selecionados.",
                )
              : `${failedCount} evento${failedCount === 1 ? "" : "s"} não puderam receber o formulário.`,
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

export default useAddFormTemplateToEvents;
