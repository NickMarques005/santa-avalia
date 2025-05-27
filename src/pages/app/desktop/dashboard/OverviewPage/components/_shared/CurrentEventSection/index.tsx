import React from "react";
import styles from "./currentEventSection.module.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import images from "@/utils/ui/images/images";

interface CurrentEventSectionProps {
    eventName: string;
    eventPeriod: string;
    eventStatus: string;
    eventImage?: string;
}

const CurrentEventSection: React.FC<CurrentEventSectionProps> = ({
    eventName,
    eventPeriod,
    eventStatus,
    eventImage,
}) => {
    return (
        <div className={styles.currentEventContainer}>
            
            <div className={styles.currentEventContentContainer}>
                <h2 className={styles.eventName}>{eventName}</h2>
                <div className={styles.eventInfoRow}>
                    <BaseIcon name={"FaCalendar"} size={18} color={"#eeeeee"} />
                    <span>{eventPeriod}</span>
                </div>
                <div className={styles.eventInfoRow}>
                    <BaseIcon name={"FaClock"} size={18} color={"#eeeeee"} />
                    <span>Status: {eventStatus}</span>
                </div>
                <div className={styles.eventButtonGroup}>
                    <button className={styles.outlineButton}>
                        Ver Detalhes do Evento
                    </button>
                    <button className={styles.primaryButton}>
                        Ir para Avaliações
                    </button>
                </div>
            </div>

            <div className={styles.currentEventImageContainer}>
                {eventImage ? (
                    <img
                        src={eventImage }
                        alt="Imagem do Evento"
                        className={styles.eventImage}
                    />
                ) : (
                    <img
                        src={images.event_images.logo.santaavalia_event_icon_white}
                        alt={"logo-event-icon"}
                        className={styles.eventIconImage}
                    />
                )}
            </div>
        </div>
    );
};

export default CurrentEventSection;
