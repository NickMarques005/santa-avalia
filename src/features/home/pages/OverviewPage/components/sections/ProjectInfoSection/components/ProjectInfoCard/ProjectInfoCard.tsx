import React from "react";
import styles from "./ProjectInfoCard.module.scss";

export interface ProjectInfoCardProps {
    icon: React.ReactNode;
    label: string;
    value: string;
    sub: string;
    accent: string;
    bg: string;
}

const ProjectInfoCard: React.FC<ProjectInfoCardProps> = ({ icon, label, value, sub, accent, bg }) => {
    return (
        <div
            className={styles.card}
            style={{ "--accent": accent, "--bg": bg } as React.CSSProperties}
        >
            <div className={styles.top}>
                <div className={styles.iconWrapper}>
                    {icon}
                </div>
                <span className={styles.label}>{label}</span>
            </div>

            <div className={styles.bottom}>
                <span className={styles.value}>{value}</span>
                <span className={styles.sub}>{sub}</span>
            </div>
        </div>
    );
};

export default ProjectInfoCard;