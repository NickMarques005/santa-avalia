import { useCallback } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { generateFakeId } from "@/shared/utils/id/generateFakeId";
import {
  DailySlot,
  SingleSlot,
  EventPeriodSlot,
} from "@/shared/types/features/period/period.types";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

export function usePeriodSlotsBehavior() {
  const { control, watch } = useFormContext<CreateEventFormValues>();
  const period = watch("period") ?? { startDate: "", endDate: "", slots: [] };

  const periodSlotsArray = useFieldArray({
    control,
    name: "period.slots",
    keyName: "fieldKey", // Evita conflito com o "id" do slot, que é usado para identificar cada slot de forma estável.
  });

  const hasStart = !!(
    period?.startDate && String(period.startDate).trim() !== ""
  );
  const isSingleDay = !period?.endDate || period?.endDate === period?.startDate;

  const addSlot = useCallback(() => {
    if (!hasStart) {
      console.warn(
        "Não é possível adicionar horário sem definir a data de início do evento.",
      );
      return;
    }

    if (isSingleDay) {
      const slot: SingleSlot = {
        id: generateFakeId(),
        recurrence: "single",
        date: period.startDate ?? "",
        startTime: "09:00",
        endTime: "10:00",
      };
      periodSlotsArray.append(slot);
    } else {
      const slot: DailySlot = {
        id: generateFakeId(),
        recurrence: "daily",
        startTime: "09:00",
        endTime: "10:00",
        weekdays: [],
      };
      periodSlotsArray.append(slot);
    }
  }, [periodSlotsArray, hasStart, isSingleDay, period.startDate]);

  const removeSlot = useCallback(
    (slotId: string) => {
      const index = periodSlotsArray.fields.findIndex((f) => f.id === slotId);
      if (index === -1) return;
      periodSlotsArray.remove(index);
    },
    [periodSlotsArray],
  );

  const updateSlot = useCallback(
    (slotId: string, next: EventPeriodSlot) => {
      const index = periodSlotsArray.fields.findIndex((f) => f.id === slotId);
      if (index === -1) return;
      periodSlotsArray.update(index, next);
    },
    [periodSlotsArray],
  );

  // Reordena os slots via drag and drop.
  const reorderSlots = useCallback(
    (newOrder: EventPeriodSlot[]) => {
      periodSlotsArray.replace(newOrder);
    },
    [periodSlotsArray],
  );

  return {
    periodSlotsArray,
    addSlot,
    removeSlot,
    updateSlot,
    reorderSlots,
    hasStart,
    isSingleDay,
    period,
  };
}