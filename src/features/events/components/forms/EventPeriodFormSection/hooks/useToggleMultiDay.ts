import { useCallback } from "react";
import { useFormContext } from "react-hook-form";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { UseFieldArrayReturn } from "react-hook-form";
import { EventPeriodFormFields } from "../types";

type PeriodSlotsFieldArray = UseFieldArrayReturn<
  EventPeriodFormFields,
  "period.slots",
  "id"
>;

/**
 * Hook responsável apenas pelo toggle "Evento com mais de um dia?" e ações colaterais:
 * - habilitar: setar endDate = startDate (conveniência UX)
 * - desabilitar: remover endDate e executar cleanup de slots (remover single que não apontam ao start)
 */
export const useToggleMultiDay = (periodSlotsArray: PeriodSlotsFieldArray) => {
  const { getValues, setValue } = useFormContext<EventPeriodFormFields>();

  const ensureIdAndNormalize = (raw: Record<string, unknown>): EventPeriodSlot => {
    const id =
      typeof raw?.id === "string" && raw.id ? raw.id : generateFakeId();
    return { ...raw, id } as EventPeriodSlot;
  };

  const cleanupSingleSlotsWhenDisableMultiDay = useCallback(() => {
    const current = (getValues("period") ?? {}) as {
      startDate?: string | null;
      slots?: unknown[];
    };
    const startDate = current.startDate;
    const currentSlotsRaw = Array.isArray(current.slots) ? current.slots : [];

    // mantém daily/weekly e single cujo date === startDate
    const filteredRaw = currentSlotsRaw.filter((slot) => {
      if (!slot || typeof slot !== "object") return false;
      const s = slot as Record<string, unknown>;
      if (s.recurrence === "single") {
        return s.date === startDate;
      }
      return true;
    });

    const filteredWithIds: EventPeriodSlot[] = filteredRaw.map((slot) =>
      ensureIdAndNormalize(slot as Record<string, unknown>),
    );

    const changed = filteredWithIds.length !== currentSlotsRaw.length;
    if (changed) {
      // replace atualiza o único useFieldArray compartilhado
      periodSlotsArray.replace(filteredWithIds);
    }
  }, [getValues, periodSlotsArray]);

  const handleToggle = useCallback(
    (checked: boolean) => {
      const currentPeriod = (getValues("period") ?? {}) as {
        startDate?: string | null;
      };

      if (checked) {
        setValue("period.endDate", currentPeriod.startDate ?? undefined, {
          shouldValidate: true,
          shouldDirty: true,
        });
        return;
      }

      setValue("period.endDate", undefined, {
        shouldValidate: true,
        shouldDirty: true,
      });

      // rodar cleanup após a atualização do form store — evita race conditions com getValues()
      Promise.resolve().then(() => {
        try {
          cleanupSingleSlotsWhenDisableMultiDay();
        } catch (err) {
          console.error("Falha no cleanup ao desabilitar multi-day:", err);
        }
      });
    },
    [getValues, setValue, cleanupSingleSlotsWhenDisableMultiDay],
  );

  return { handleToggle, cleanupSingleSlotsWhenDisableMultiDay };
};
