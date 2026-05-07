import { useCallback } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

/**
 * Hook responsável apenas pelo toggle "Evento com mais de um dia?" e ações colaterais:
 * - habilitar: setar endDate = startDate (conveniência UX)
 * - desabilitar: remover endDate e executar cleanup de slots (remover single que não apontam ao start)
 *
 * O cleanup garante que cada slot resultante tenha `id: string` (requisito do useFieldArray).
 */
export const useToggleMultiDay = () => {
  // pegar control para usar no useFieldArray e set/get values para manipular o form
  const { getValues, setValue, control } = useFormContext<CreateEventFormValues>();

  // useFieldArray ligado ao mesmo caminho do form para podermos chamar replace()
  const { replace } = useFieldArray({
    control,
    name: "period.slots" as any,
  });

  const ensureIdAndNormalize = (raw: any): EventPeriodSlot => {
    const id = typeof raw?.id === "string" && raw.id ? raw.id : generateFakeId();
    return { ...raw, id } as EventPeriodSlot;
  };

  const cleanupSingleSlotsWhenDisableMultiDay = useCallback(() => {
    const current = (getValues("period") ?? {}) as { startDate?: string | null; slots?: unknown[] };
    const startDate = current.startDate;
    const currentSlotsRaw = Array.isArray(current.slots) ? current.slots : [];

    // mantém daily/weekly e single cujo date === startDate
    const filteredRaw = currentSlotsRaw.filter((slot: any) => {
      if (!slot || typeof slot !== "object") return false;
      if (slot.recurrence === "single") {
        return slot.date === startDate;
      }
      return true;
    });

    const filteredWithIds: EventPeriodSlot[] = filteredRaw.map((slot: any) => ensureIdAndNormalize(slot));

    const changed = filteredWithIds.length !== currentSlotsRaw.length;
    if (changed) {
      // replace atualiza corretamente o useFieldArray internals (indexes / ids)
      replace(filteredWithIds as any);
      // atualiza também o form state (marcando dirty/validate)
      setValue("period.slots", filteredWithIds as any, { shouldDirty: true, shouldValidate: true });
    }
  }, [getValues, replace, setValue]);

  const handleToggle = useCallback(
    (checked: boolean) => {
      const currentPeriod = (getValues("period") ?? {}) as { startDate?: string | null };

      if (checked) {
        // Ligar multi-day: setar endDate = startDate (se existir) — usar undefined quando não houver startDate
        setValue("period.endDate", currentPeriod.startDate ?? undefined, {
          shouldValidate: true,
          shouldDirty: true,
        });
        return;
      }

      // Desligar multi-day: remover endDate (usar undefined) e rodar cleanup em microtask
      setValue("period.endDate", undefined, {
        shouldValidate: true,
        shouldDirty: true,
      });

      // rodar cleanup após a atualização do form store — evita race conditions com getValues()
      Promise.resolve().then(() => {
        try {
          cleanupSingleSlotsWhenDisableMultiDay();
        } catch (err) {
          // não deve quebrar a UI; log para debug
          // eslint-disable-next-line no-console
          console.error("Falha no cleanup ao desabilitar multi-day:", err);
        }
      });
    },
    [getValues, setValue, cleanupSingleSlotsWhenDisableMultiDay]
  );

  return { handleToggle, cleanupSingleSlotsWhenDisableMultiDay };
};