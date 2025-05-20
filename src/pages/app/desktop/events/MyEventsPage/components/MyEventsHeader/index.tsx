import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";

const MyEventsHeader = () => {
    return (
        <div className={styles.header}>
            <div className={styles.infoContainer}>
                <h2>Meus Eventos</h2>
                <div className={styles.infoDescription}>
                    <span>Visualize e gerencie todos os eventos que você criou ou está associado.</span>
                </div>
            </div>
            <div className={styles.actionsContainer}>
                <button className={styles.addEventButton} onClick={() => console.log("Adicionar Evento")}>
                    <BaseIcon name="FaPlus" size={16} color="white" />
                    <span>Adicionar Novo Evento</span>
                </button>
            </div>
        </div>
    );
};

export default MyEventsHeader;