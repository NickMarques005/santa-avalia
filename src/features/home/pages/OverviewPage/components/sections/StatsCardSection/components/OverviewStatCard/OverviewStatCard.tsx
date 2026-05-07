import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import { MdArrowOutward } from "react-icons/md";
import styles from "./OverviewStatCard.module.scss";
import { OverviewStatCardItem } from "@/features/home/types/overview-stats.types";

const OverviewStatCard: React.FC<OverviewStatCardItem> = ({
    icon: Icon,
    title,
    value,
    label,
    detail,
    buttonLabel,
    onButtonClick,
    variant,
}) => {
    const isRed = variant === "red";

    return (
        <div className={`${styles.card} ${isRed ? styles.red : styles.default}`}>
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

            <Button variant={isRed ? "glass" : "outline"} scheme={isRed ? "white" : "neutral"} style={{ width: "100%" }} onClick={onButtonClick}>
                {buttonLabel}
                <MdArrowOutward size={16} />
            </Button>
        </div>
    );
};

export default OverviewStatCard;