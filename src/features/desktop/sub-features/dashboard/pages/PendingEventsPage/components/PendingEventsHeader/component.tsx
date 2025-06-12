import { DesktopTopicHeader } from "@/features/desktop/components/DesktopTopicHeader";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { CalendarButton } from "./component.styled";

const PendingEventsHeader = () => {
  return (
    <DesktopTopicHeader
      title="Eventos Pendentes"
      description="Acompanhe todos os eventos futuros que estão programados para acontecer, mas que ainda não foram realizados."
    >
      <CalendarButton onClick={() => console.log("Toggle Calendário")}>
        <BaseIcon name="FaCalendarDays" size={16} color="#333" />
        <span>Visualizar em Calendário</span>
      </CalendarButton>
    </DesktopTopicHeader>
  );
};

export default PendingEventsHeader;
