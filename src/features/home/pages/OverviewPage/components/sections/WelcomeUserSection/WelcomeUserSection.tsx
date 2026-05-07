import React from "react";
import { MdWavingHand } from "react-icons/md";
import styles from "./WelcomeUserSection.module.scss";
import { formatTodayLong, getTimeGreeting } from "@/shared/utils/date/formatDate";
import { WelcomeUserSectionProps } from "./types";

const WelcomeUserSection: React.FC<WelcomeUserSectionProps> = ({ userName }) => {
    return (
        <div className={styles.container}>
            <div className={styles.textBlock}>
                <span className={styles.greeting}>
                    {getTimeGreeting()} <MdWavingHand className={styles.wave} />
                </span>
                <h1 className={styles.name}>Bem-vindo(a), {userName ?? "Usuário"}!</h1>
                <p className={styles.subtitle}>Veja um resumo do que está acontecendo hoje.</p>
            </div>
            <div className={styles.dateBadge}>
                <span className={styles.dateText}>{formatTodayLong()}</span>
            </div>
        </div>
    );
};

export default WelcomeUserSection;