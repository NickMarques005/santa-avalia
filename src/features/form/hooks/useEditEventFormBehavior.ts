import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateEventForm } from "@/features/form/services/useUpdateEventForm.api";
import type { EditFormItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import {
  eventFormBasicFieldsSchema,
  EventFormBasicFieldsValues,
  DEFAULT_EVENT_FORM_BASIC_FIELDS,
} from "@/features/form/constants/eventFormFieldsSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseEditEventFormBehaviorParams {
  eventId: string | null;
  form: EditFormItem;
  onDone: () => void;
}

// Edição de "informações básicas" de 1 form já existente (título/descrição/
// tema/3 configs) — conteúdo/seções é 100% Form Builder, fora daqui.
export function useEditEventFormBehavior({
  eventId,
  form,
  onDone,
}: UseEditEventFormBehaviorParams) {
  const { success, error } = useRequestToast();
  const updateMutation = useUpdateEventForm();

  const buildDefaultValues = (f: EditFormItem): EventFormBasicFieldsValues => ({
    ...DEFAULT_EVENT_FORM_BASIC_FIELDS,
    title: f.title,
    description: f.description ?? "",
    themeColor: f.theme?.color ?? DEFAULT_EVENT_FORM_BASIC_FIELDS.themeColor,
    visibility: f.settings?.visibility ?? DEFAULT_EVENT_FORM_BASIC_FIELDS.visibility,
    oneQuestionPerPage:
      f.settings?.experience?.oneQuestionPerPage ??
      DEFAULT_EVENT_FORM_BASIC_FIELDS.oneQuestionPerPage,
    scoringMode: f.settings?.evaluation?.scoringMode ?? DEFAULT_EVENT_FORM_BASIC_FIELDS.scoringMode,
    requireManualFinalGrade:
      f.settings?.evaluation?.requireManualFinalGrade ?? DEFAULT_EVENT_FORM_BASIC_FIELDS.requireManualFinalGrade,
    submissionMode:
      f.settings?.submission?.mode ?? DEFAULT_EVENT_FORM_BASIC_FIELDS.submissionMode,
  });

  const methods = useForm<EventFormBasicFieldsValues>({
    resolver: zodResolver(eventFormBasicFieldsSchema),
    mode: "onBlur",
    defaultValues: buildDefaultValues(form),
  });

  // Reseta o form se os dados do MESMO form forem atualizados enquanto o
  // painel está aberto (ex: refetch em background) — mesmo motivo do
  // equivalente em useEditEventDisciplineBehavior.
  useEffect(() => {
    methods.reset(buildDefaultValues(form));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.id, form.updatedAt]);

  const submit = async (values: EventFormBasicFieldsValues) => {
    if (!eventId) return;
    try {
      await updateMutation.mutateAsync({
        eventId,
        formId: form.id,
        payload: {
          title: values.title.trim(),
          description: values.description?.trim() || undefined,
          theme: { color: values.themeColor },
          // Partial<FormSettings> ainda exige cada sub-objeto presente completo (Partial é raso) — parte do que o
          // formulário JÁ TEM (e só na falta dele, do default) e sobrescreve só os campos editáveis no painel; partir
          // sempre do default devolvia nota máxima, nota manual e demais ajustes ao padrão a cada edição.
          settings: {
            visibility: values.visibility,
            experience: {
              ...(form.settings?.experience ?? DEFAULT_FORM_SETTINGS.experience),
              oneQuestionPerPage: values.oneQuestionPerPage,
            },
            evaluation: {
              ...(form.settings?.evaluation ?? DEFAULT_FORM_SETTINGS.evaluation),
              scoringMode: values.scoringMode,
              // A nota manual só existe sem pontuação automática.
              requireManualFinalGrade: values.scoringMode === "none" && values.requireManualFinalGrade,
            },
            submission: {
              ...(form.settings?.submission ?? DEFAULT_FORM_SETTINGS.submission),
              mode: values.submissionMode,
            },
          },
        },
      });
      success(`As alterações em ${values.title.trim()} foram salvas`, "Formulário atualizado com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar o formulário."));
    }
  };

  return {
    methods,
    isSubmitting: updateMutation.isPending,
    submit,
  };
}

export default useEditEventFormBehavior;
