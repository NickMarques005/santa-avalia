import { useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { syncSlotsWithPeriodDates } from "@/features/events/helpers/syncSlotsWithPeriodDates";
import { EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { EventPeriodFormFields } from "../types";

type PeriodSlotsFieldArray = {
  replace: (slots: EventPeriodSlot[]) => void;
};

/**
 * Quando início/término do período mudam, os horários de data única acompanham (ver `syncSlotsWithPeriodDates`).
 * Usado pelo formulário de criação e pelo de edição do evento — os dois montam o mesmo `EventPeriodFormSection`.
 * A primeira leitura (ou o carregamento tardio dos dados do evento, com início antes vazio) só registra o valor.
 */
export const useSyncSlotsWithPeriodDates = (periodSlotsArray: PeriodSlotsFieldArray) => {
  const { watch, getValues } = useFormContext<EventPeriodFormFields>();
  const startDate = watch("period.startDate");
  const endDate = watch("period.endDate");
  const previous = useRef({ start: startDate, end: endDate });

  useEffect(() => {
    const prev = previous.current;
    previous.current = { start: startDate, end: endDate };

    const slots = (getValues("period.slots") ?? []) as EventPeriodSlot[];
    const synced = syncSlotsWithPeriodDates(slots, prev, { start: startDate, end: endDate });
    if (synced !== slots) periodSlotsArray.replace(synced);
  }, [startDate, endDate]); // eslint-disable-line react-hooks/exhaustive-deps
};
