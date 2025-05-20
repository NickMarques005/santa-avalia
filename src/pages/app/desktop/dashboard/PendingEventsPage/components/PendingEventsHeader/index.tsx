import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";

const PendingEventsHeader = () => {
    return (
        <div className={styles.header}>
            <div className={styles.infoContainer}>
                <h2>Eventos Pendentes</h2>
                <div className={styles.infoDescription}>
                    <span>Acompanhe todos os eventos futuros que estão programados para acontecer, mas que ainda não foram realizados.</span>
                </div>
            </div>
            <div className={styles.actionsContainer}>
                <button className={styles.calendarButton} onClick={() => console.log("Toggle Calendário")}>
                    <BaseIcon name="FaCalendarDays" size={16} color="#333" />
                    <span>Visualizar em Calendário</span>
                </button>
            </div>
        </div>
    );
};

export default PendingEventsHeader;