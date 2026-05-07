import React from "react";
import { MdArrowOutward } from "react-icons/md";
import styles from "./AdminStatCard.module.scss";
import { AdminStatCardItem } from "./types";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";

const AdminStatCard: React.FC<AdminStatCardItem> = ({
    icon: Icon,
    title,
    value,
    label,
    detail,
    actionLabel,
    actionLink,
    variant,
}) => {
    const isBlue = variant === "blue";

    return (
        <div className={`${styles.card} ${isBlue ? styles.blue : styles.default}`}>
            <span className={styles.blob} aria-hidden />

            <div className={styles.iconBox}>
                <Icon size={20} />
            </div>

            <div className={styles.body}>
                <p className={styles.title}>{title}</p>
                <div className={styles.valueRow}>
                    <span className={styles.value}>{value}</span>
                    <span className={styles.label}>{label}</span>
                </div>
                <p className={styles.detail}>{detail}</p>
            </div>

            <ButtonLink
                variant={isBlue ? "glass" : "outline"}
                scheme={isBlue ? "white" : "neutral"}
                style={{ width: "100%" }}
                href={actionLink}
            >
                {actionLabel}
                <MdArrowOutward size={16} />
            </ButtonLink>
        </div>
    );
};

export default AdminStatCard;