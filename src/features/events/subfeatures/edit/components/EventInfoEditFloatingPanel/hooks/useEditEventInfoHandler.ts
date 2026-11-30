import { useMemo } from "react";
import { FieldPath, useFormState } from "react-hook-form";
import { useEditEventInfo } from "@/features/events/subfeatures/edit/contexts/EditEventInfoContext";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventInfoUpdateService } from "@/features/events/hooks/useEventInfoUpdateService";
import {
  editEventInfoSchema,
  EditEventInfoFormValues,
} from "@/features/events/constants/editEventInfoSchema";
import { validateEventPeriod } from "@/features/events/helpers/eventPeriodValidation";
import { mapEditEventInfoFormToPayload } from "@/features/events/helpers/mapEditEventInfoFormToPayload";
import { mapEventToEditFormValues } from "@/features/events/helpers/mapEventToEditFormValues";
import { useFocusFieldAcrossNavigation } from "@/features/form/hooks/useFocusFieldAcrossNavigation";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { resolveTabForFieldPath } from "../constants/editEventInfoFieldTabMap";
import { pickFirstInvalidFieldPath } from "./pickFirstInvalidFieldPath";
import { EditEventInfoTabType } from "../constants/editEventInfoTab.options";

type UseEditEventInfoHandlerArgs = {
  activeTab: EditEventInfoTabType;
  onTabChange: (tab: EditEventInfoTabType) => void;
};

const ROOT_SERVER_ERROR_KEY = "root.serverError" as FieldPath<EditEventInfoFormValues>;

// Orquestra o submit do EventInfoEditFloatingPanel — mesmo formato de
// useCreateEventHandler (CreateEventFloatingPanel), adaptado: sem
// confirmAndRun no save em si (editar informações não é destrutivo, só o
// fechamento com alterações pendentes pede confirmação, isso já é resolvido
// no requestClose do EditEventInfoProvider).
export const useEditEventInfoHandler = ({
  activeTab,
  onTabChange,
}: UseEditEventInfoHandlerArgs) => {
  const { methods, close } = useEditEventInfo();
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;

  const { updateInfo, isUpdating } = useEventInfoUpdateService({
    id: event?.id ?? "",
  });

  const { error: toastError, success: toastSuccess } = useRequestToast();
  const { handleSubmit, setError, clearErrors } = methods;

  const { focusField } = useFocusFieldAcrossNavigation<
    EditEventInfoFormValues,
    EditEventInfoTabType
  >({
    methods,
    resolveView: resolveTabForFieldPath as (path: string) => EditEventInfoTabType,
    currentView: activeTab,
    navigateToView: onTabChange,
  });

  const { isSubmitting, isDirty } = useFormState({ control: methods.control });
  const submitDisabled = useMemo(
    () => Boolean(isUpdating) || Boolean(isSubmitting) || !isDirty,
    [isUpdating, isSubmitting, isDirty],
  );

  const performUpdate = async (data: EditEventInfoFormValues) => {
    if (!event) return;

    try {
      const initial = mapEventToEditFormValues(event);
      const payload = mapEditEventInfoFormToPayload(data, initial);

      // isDirty já bloqueia o botão, mas o diff aqui compara contra o evento
      // atual (não o snapshot do form no open) — se nada realmente mudou,
      // não faz sentido disparar um PATCH vazio nem o toast de sucesso.
      if (Object.keys(payload).length === 0) {
        close();
        return;
      }

      await updateInfo(payload);
      toastSuccess("Informações do evento atualizadas.");
      close();
    } catch (err: unknown) {
      console.error("Erro ao atualizar informações do evento:", err);

      if (err instanceof DefaultRequestError) {
        const message = err.message ?? "Erro ao atualizar informações do evento";
        toastError(message);
        setError(ROOT_SERVER_ERROR_KEY, { type: "manual", message });
        return;
      }

      const message =
        err instanceof Error ? err.message : "Erro desconhecido ao atualizar o evento";
      toastError(message);
      setError(ROOT_SERVER_ERROR_KEY, { type: "manual", message });
    }
  };

  const onSubmit = handleSubmit(
    async (data) => {
      clearErrors(ROOT_SERVER_ERROR_KEY);

      // 1) validação de negócio do período (cobertura de slots) — o zod
      // já rodou dentro de handleSubmit, isso cobre o que ele não cobre.
      const periodIssues = validateEventPeriod(
        data.period?.slots ?? [],
        data.period?.startDate,
        data.period?.endDate,
      );
      const periodErrors = periodIssues.filter((i) => i.level === "error");

      if (periodErrors.length > 0) {
        const firstError = periodErrors[0];
        const targetPath: FieldPath<EditEventInfoFormValues> =
          firstError.slotIndex !== undefined
            ? ("period.slots" as FieldPath<EditEventInfoFormValues>)
            : ("period.startDate" as FieldPath<EditEventInfoFormValues>);

        setError(targetPath, { type: "manual", message: firstError.message });
        focusField(targetPath);
        toastError("Corrija os problemas no período do evento antes de continuar.");
        return;
      }

      // 2) segunda camada de segurança contra drift entre resolver e schema
      const parsed = editEventInfoSchema.safeParse(data);
      if (!parsed.success) {
        parsed.error.issues.forEach((issue) => {
          const path = issue.path.join(".");
          if (path) {
            setError(path as FieldPath<EditEventInfoFormValues>, {
              type: "manual",
              message: issue.message,
            });
          } else {
            setError(ROOT_SERVER_ERROR_KEY, { type: "manual", message: issue.message });
          }
        });
        return;
      }

      await performUpdate(parsed.data);
    },
    (errors) => {
      console.error(errors);
      const firstErrorField = pickFirstInvalidFieldPath(errors);
      if (firstErrorField) focusField(firstErrorField);
      toastError("Preencha os campos obrigatórios destacados.");
    },
  );

  return {
    handleSave: onSubmit,
    isSubmitLoading: isUpdating,
    submitDisabled,
  };
};
