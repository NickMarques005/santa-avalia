
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";
import { DesktopTopicHeader } from "@/pages/app/desktop/_shared-page-structures/DesktopTopicHeader";

const MyEventsHeader = () => {
    return (
        <DesktopTopicHeader
            title="Meus Eventos"
            description="Visualize e gerencie todos os eventos que você criou ou está associado."
        >
            <button className={styles.addEventButton} onClick={() => console.log("Adicionar Evento")}>
                <BaseIcon name="FaPlus" size={16} color="white" />
                <span>Adicionar Novo Evento</span>
            </button>
        </DesktopTopicHeader>
    );
};

export default MyEventsHeader;