import React from "react";
import styles from "./appExplanationContainer.module.css";

interface AppExplanationContainerProps {
    title: string;
    subtitle: string;
}

export const AppExplanationContainer: React.FC<AppExplanationContainerProps> = ({
    title,
    subtitle
}) => {

    return (
        <div className={styles.appExplanationContainer}>
            <h1 className={styles.mainTitle}>{title}</h1>
            <h3 className={styles.mainSubtitle}>{subtitle}</h3>
        </div>
    );
};