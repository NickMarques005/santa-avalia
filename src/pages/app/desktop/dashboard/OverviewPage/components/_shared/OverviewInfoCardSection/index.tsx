import React from "react";
import styles from "./overviewInfoCardSection.module.css";
import { IconType } from "react-icons";

export type OverviewInfoCardColorVariant = "red" | "wine" | "purple" | "blue";

interface OverviewInfoCardSectionProps {
    icon: IconType;
    title: string;
    description: string;
    details: string;
    buttonLabel: string;
    onButtonClick: () => void;
    colorVariant: OverviewInfoCardColorVariant;
}

const OverviewInfoCardSection: React.FC<OverviewInfoCardSectionProps> = ({
    icon: Icon,
    title,
    description,
    details,
    buttonLabel,
    onButtonClick,
    colorVariant = "purple",
}) => {
    return (
        <div className={styles.cardContainer}>
            <div className={styles.content}>
                <div className={styles.textContent}>
                    <h3 className={styles.title}>{title}</h3>
                    <div className={styles.metaInfoContainer}>
                        <p className={styles.description}>{description}</p>
                        <p className={styles.details}>{details}</p>
                    </div>
                    <button onClick={onButtonClick} className={`${styles.button} ${styles[`${colorVariant}Button`]}`}>
                        {buttonLabel}
                    </button>
                </div>
            </div>
            <div className={`${styles.iconContainer} ${styles[`${colorVariant}Gradient`]}`}>
                <div className={styles.iconWrapper}>
                    <Icon size={34} color={"#fafafa"} />
                </div>
            </div>
        </div>
    );
};

export default OverviewInfoCardSection;
