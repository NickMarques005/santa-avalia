import React, { useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import type { EventPeriodFormFields } from "@/features/events/components/forms/EventPeriodFormSection/types";
import EventScheduleInnerContent from "./components/EventScheduleInnerContent";
import { EventScheduleFloatingPanelProps } from "./types";

const buildDefaultValues = (
  period: EventPeriodFormFields["period"] | null | undefined,
): EventPeriodFormFields => ({
  period: {
    id: period?.id ?? undefined,
    startDate: period?.startDate ?? undefined,
    endDate: period?.endDate ?? null,
    timezone: period?.timezone ?? undefined,
    slots: period?.slots ?? [],
    excludedDates: period?.excludedDates ?? undefined,
    meta: period?.meta ?? undefined,
  },
});

// Painel dedicado a editar só period.slots (horários) — sem tocar
// startDate/endDate do evento. Reaproveita o endpoint PATCH events/:id/info
// existente (sempre reenviando o período inteiro, com as datas inalteradas)
// em vez de um endpoint dedicado — ver
// progress/RDN-3K-sessions-page-redesign-backend-sync.md item 4.
// Sem Context próprio (diferente de EventInfoEditFloatingPanel): é um
// painel de propósito único, e BaseFloatingPanel já desmonta os children
// quando isOpen=false, então o form remonta do zero (com dados frescos) a
// cada abertura.
const EventScheduleFloatingPanel: React.FC<EventScheduleFloatingPanelProps> = ({
  isOpen,
  onClose,
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const event = currentEvent?.event;

  const defaultValues = useMemo(() => buildDefaultValues(event?.period), [event?.period]);
  const methods = useForm<EventPeriodFormFields>({ defaultValues });

  return (
    <BaseFloatingPanel isOpen={isOpen} onClose={onClose} height="100%" size="md">
      <FormProvider {...methods}>
        <EventScheduleInnerContent onClose={onClose} hasEvent={!!event} />
      </FormProvider>
    </BaseFloatingPanel>
  );
};

export default EventScheduleFloatingPanel;
