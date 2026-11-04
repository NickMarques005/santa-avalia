import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useUpdateEventForm } from "@/features/form/services/useUpdateEventForm.api";
import { useUpdateMyForm } from "@/features/form/services/useUpdateMyForm.api";
import { isProjectFormItem, FormOverviewItem } from "@/features/form/types/form.item.types";
import { DEFAULT_FORM_SETTINGS } from "@/features/form/types/form-settings.types";
import {
  eventFormBasicFieldsSchema,
  EventFormBasicFieldsValues,
  DEFAULT_EVENT_FORM_BASIC_FIELDS,
} from "@/features/form/constants/eventFormFieldsSchema";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

export interface UseEditMyFormBehaviorParams {
  item: FormOverviewItem;
  onDone: () => void;
}

// Edição de "informações básicas" (título/descrição/tema/3 configs) de um
// form da listagem "Meus Formulários" — mesmos campos/schema de
// useEditEventFormBehavior (Recursos), mas escolhe o endpoint certo
// conforme o tipo do item: form de projeto segue aninhado em
// events/:eventId/forms (useUpdateEventForm), form individual é global em
// forms/:id (useUpdateMyForm). Conteúdo/seções continuam 100% Form Builder.
export function useEditMyFormBehavior({ item, onDone }: UseEditMyFormBehaviorParams) {
  const { success, error } = useRequestToast();
  const updateEventFormMutation = useUpdateEventForm();
  const updateMyFormMutation = useUpdateMyForm();

  const buildDefaultValues = (f: FormOverviewItem): EventFormBasicFieldsValues => ({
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
    defaultValues: buildDefaultValues(item),
  });

  // Reseta o form se os dados do MESMO item forem atualizados enquanto o
  // painel está aberto (ex: refetch em background).
  useEffect(() => {
    methods.reset(buildDefaultValues(item));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, item.updatedAt]);

  const submit = async (values: EventFormBasicFieldsValues) => {
    const payload = {
      title: values.title.trim(),
      description: values.description?.trim() || undefined,
      theme: { color: values.themeColor },
      // Partial<FormSettings> ainda exige cada sub-objeto presente completo (Partial é raso) — parte do que o
      // formulário JÁ TEM (e só na falta dele, do default) e sobrescreve só os campos editáveis no painel; partir
      // sempre do default devolvia nota máxima, nota manual e demais ajustes ao padrão a cada edição.
      settings: {
        visibility: values.visibility,
        experience: {
          ...(item.settings?.experience ?? DEFAULT_FORM_SETTINGS.experience),
          oneQuestionPerPage: values.oneQuestionPerPage,
        },
        evaluation: {
          ...(item.settings?.evaluation ?? DEFAULT_FORM_SETTINGS.evaluation),
          scoringMode: values.scoringMode,
          // A nota manual só existe sem pontuação automática.
          requireManualFinalGrade: values.scoringMode === "none" && values.requireManualFinalGrade,
        },
        submission: {
          ...(item.settings?.submission ?? DEFAULT_FORM_SETTINGS.submission),
          mode: values.submissionMode,
        },
      },
    };

    try {
      if (isProjectFormItem(item)) {
        await updateEventFormMutation.mutateAsync({ eventId: item.eventId, formId: item.id, payload });
      } else {
        await updateMyFormMutation.mutateAsync({ formId: item.id, payload });
      }
      success(`As alterações em ${values.title.trim()} foram salvas`, "Formulário atualizado com sucesso");
      onDone();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível atualizar o formulário."));
    }
  };

  return {
    methods,
    isSubmitting: updateEventFormMutation.isPending || updateMyFormMutation.isPending,
    submit,
  };
}

export default useEditMyFormBehavior;
