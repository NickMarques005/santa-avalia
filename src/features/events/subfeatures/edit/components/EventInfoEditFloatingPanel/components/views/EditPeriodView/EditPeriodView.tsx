import React from "react";
import EventPeriodFormSection from "@/features/events/components/forms/EventPeriodFormSection";
import EditPeriodSection from "@/features/events/subfeatures/edit/pages/EditEventInfoPage/components/EditPeriodSection";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import FormViewContainer from "@/shared/components/composition/container/FormViewContainer";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useCurrentEventPhase } from "@/features/events/hooks/useCurrentEventPhase";

// Evento encerrado/cancelado: o período é um fato histórico (sessões, relatórios e a janela das avaliações já
// feitas dependem dele) — o backend recusa a mudança, então só mostramos o período atual, sem o formulário.
const EditPeriodView: React.FC = () => {
  const { currentEvent } = useCurrentEditEvent();
  const { isClosed, endedLabel } = useCurrentEventPhase();

  if (isClosed) {
    return (
      <FormViewContainer>
        <InfoMessage dismissible={false}
          title={`Período bloqueado — evento ${endedLabel}`}
          description="O período e os horários não podem ser alterados depois que o evento termina: as sessões, as avaliações e os relatórios já dependem dessas datas. Nome, descrição, imagem e local continuam editáveis."
        />
        <CustomWrapper>
          <EditPeriodSection period={currentEvent?.event.period} />
        </CustomWrapper>
      </FormViewContainer>
    );
  }

  return (
    <FormViewContainer>
      <CustomWrapper>
        <EventPeriodFormSection />
      </CustomWrapper>
    </FormViewContainer>
  );
};

export default EditPeriodView;
