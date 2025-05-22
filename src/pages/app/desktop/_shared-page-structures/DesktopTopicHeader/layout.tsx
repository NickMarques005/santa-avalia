import { ReactNode } from "react";
import styles from "./styles.module.css";

interface DesktopTopicHeaderLayoutProps {
    title: string;
    description?: string;
    children?: ReactNode;
}

export const DesktopTopicHeaderLayout = ({
    title,
    description,
    children,
}: DesktopTopicHeaderLayoutProps) => {
    return (
        <div className={styles.header}>
            <div className={styles.infoContainer}>
                <h2>{title}</h2>
                {description && (
                    <div className={styles.infoDescription}>
                        <span>{description}</span>
                    </div>
                )}
            </div>
            {children && (
                <div className={styles.actionsContainer}>
                    {children}
                </div>
            )}
        </div>
    );
};
