import { DesktopTopicHeader } from "@/pages/app/desktop/_shared-page-structures/DesktopTopicHeader";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";

const PendingEventsHeader = () => {
    return (
        <DesktopTopicHeader
            title="Eventos Pendentes"
            description="Acompanhe todos os eventos futuros que estão programados para acontecer, mas que ainda não foram realizados."
        >
            <button className={styles.calendarButton} onClick={() => console.log("Toggle Calendário")}>
                <BaseIcon name="FaCalendarDays" size={16} color="#333" />
                <span>Visualizar em Calendário</span>
            </button>
        </DesktopTopicHeader>
    );
};

export default PendingEventsHeader;