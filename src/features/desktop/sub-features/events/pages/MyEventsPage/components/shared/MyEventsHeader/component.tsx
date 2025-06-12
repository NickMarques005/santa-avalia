import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { DesktopTopicHeader } from "@/features/desktop/components/DesktopTopicHeader";
import * as Styled from "./component.styled";

const MyEventsHeader = () => {
  return (
    <DesktopTopicHeader
      title="Meus Eventos"
      description="Visualize e gerencie todos os eventos que você criou ou está associado."
    >
      <Styled.AddEventButton onClick={() => console.log("Adicionar Evento")}>
        <BaseIcon name="FaPlus" size={16} color="white" />
        <span>Adicionar Novo Evento</span>
      </Styled.AddEventButton>
    </DesktopTopicHeader>
  );
};

export default MyEventsHeader;
