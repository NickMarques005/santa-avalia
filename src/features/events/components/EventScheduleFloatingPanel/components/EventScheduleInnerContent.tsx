import React from "react";
import { useFormContext } from "react-hook-form";
import { LuCalendarCog } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import type { EventPeriodFormFields } from "@/features/events/components/forms/EventPeriodFormSection/types";
import { useEventScheduleHandler } from "../hooks/useEventScheduleHandler";
import EventScheduleFormSection from "./EventScheduleFormSection";
import styles from "./EventScheduleInnerContent.module.scss";

interface EventScheduleInnerContentProps {
  onClose: () => void;
  hasEvent: boolean;
}

const EventScheduleInnerContent: React.FC<EventScheduleInnerContentProps> = ({
  onClose,
  hasEvent,
}) => {
  const methods = useFormContext<EventPeriodFormFields>();
  const { handleSave, isSubmitLoading, submitDisabled } = useEventScheduleHandler({
    methods,
    onSuccess: onClose,
  });

  return (
    <>
      <FloatingPanelHeader
        title="Editar Horários do Evento"
        subtitle="Configure os horários que geram as sessões deste evento. As datas de início e término do evento não são alteradas aqui — para isso, edite o período do evento."
        icon={LuCalendarCog}
        onClose={onClose}
      />

      <FloatingPanelContent>
        {hasEvent ? (
          <EventScheduleFormSection />
        ) : (
          <p className={styles.emptyState}>Carregando dados do evento...</p>
        )}
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button
          leftIcon={LuCalendarCog}
          onClick={handleSave}
          disabled={submitDisabled || !hasEvent}
          loading={isSubmitLoading}
        >
          Salvar horários
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

export default EventScheduleInnerContent;
