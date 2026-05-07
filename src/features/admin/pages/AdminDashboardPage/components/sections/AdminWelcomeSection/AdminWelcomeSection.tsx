import React from "react";
import { MdWavingHand } from "react-icons/md";
import styles from "./AdminWelcomeSection.module.scss";
import { formatTodayLong, getTimeGreeting } from "@/shared/utils/date/formatDate";
import { AdminWelcomeSectionProps } from "./types";

const AdminWelcomeSection: React.FC<AdminWelcomeSectionProps> = ({ adminName }) => {
    return (
        <div className={styles.container}>
            <div className={styles.textBlock}>
                <span className={styles.greeting}>
                    {getTimeGreeting()} <MdWavingHand className={styles.wave} />
                </span>
                <h1 className={styles.name}>Bem-vindo(a), {adminName ?? "Admin"}!</h1>
                <p className={styles.subtitle}>Gerencie e monitore a plataforma.</p>
            </div>
            <div className={styles.dateBadge}>
                <span className={styles.dateText}>{formatTodayLong()}</span>
            </div>
        </div>
    );
};

export default AdminWelcomeSection;