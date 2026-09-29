import { useMemo } from "react";
import { useFormState, type UseFormReturn } from "react-hook-form";
import { editPeriodSchema } from "@/features/events/constants/editPeriodLayerSchema";
import { validateEventPeriod } from "@/features/events/helpers/eventPeriodValidation";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { DefaultRequestError } from "@/shared/types/api/defaultRequestError";
import { useUpdateEventSchedule } from "./useUpdateEventSchedule";
import type { EventPeriod } from "@/shared/types/features/period/period.types";
import type { EventPeriodFormFields } from "@/features/events/components/forms/EventPeriodFormSection/types";

interface UseEventScheduleHandlerArgs {
  methods: UseFormReturn<EventPeriodFormFields>;
  onSuccess: () => void;
}

// Mirror simplificado de useEditEventInfoHandler.ts — sem tabs (painel de
// propósito único) e sem o segundo diff de payload: o único campo editável é
// period.slots, então isDirty já é sinal suficiente pra habilitar o Salvar,
// e o período inteiro (datas inalteradas incluídas) é sempre reenviado —
// ver useUpdateEventSchedule.ts.
export function useEventScheduleHandler({ methods, onSuccess }: UseEventScheduleHandlerArgs) {
  const { handleSubmit, setError, clearErrors } = methods;
  const { isSubmitting, isDirty } = useFormState({ control: methods.control });
  const { updateSchedule, isUpdating } = useUpdateEventSchedule();
  const { error: toastError, success: toastSuccess } = useRequestToast();

  const submitDisabled = useMemo(
    () => Boolean(isUpdating) || Boolean(isSubmitting) || !isDirty,
    [isUpdating, isSubmitting, isDirty],
  );

  const onSubmit = handleSubmit(async (data) => {
    clearErrors("period.slots");

    // 1) validação de negócio (cobertura de slots) — mesma função usada na
    // edição do período completo.
    const periodIssues = validateEventPeriod(
      data.period.slots ?? [],
      data.period.startDate,
      data.period.endDate,
    );
    const periodErrors = periodIssues.filter((issue) => issue.level === "error");
    if (periodErrors.length > 0) {
      setError("period.slots", { type: "manual", message: periodErrors[0].message });
      toastError("Corrija os problemas nos horários antes de continuar.");
      return;
    }

    // 2) segunda camada de segurança contra drift entre resolver e schema
    const parsed = editPeriodSchema.safeParse(data.period);
    if (!parsed.success) {
      toastError(parsed.error.issues[0]?.message ?? "Verifique os horários preenchidos.");
      return;
    }

    try {
      // Mesma convenção de mapEditEventInfoFormToPayload.ts: reenvia o valor
      // do form (validado, não o output do zod) com cast pro tipo de
      // domínio — editPeriodSchema espelha EventPeriod campo a campo.
      await updateSchedule(data.period as EventPeriod);
      toastSuccess("Horários do evento atualizados.");
      onSuccess();
    } catch (err: unknown) {
      console.error("Erro ao atualizar horários do evento:", err);
      const message =
        err instanceof DefaultRequestError
          ? err.message ?? "Erro ao atualizar horários do evento"
          : err instanceof Error
            ? err.message
            : "Erro desconhecido ao atualizar os horários";
      toastError(message);
    }
  });

  return { handleSave: onSubmit, isSubmitLoading: isUpdating, submitDisabled };
}

export default useEventScheduleHandler;
