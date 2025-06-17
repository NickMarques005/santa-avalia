import styles from "./DesktopTopicHeader.module.scss";
import { DesktopTopicHeaderProps } from "./types";

const DesktopTopicHeader = ({
    title,
    description,
    children
}: DesktopTopicHeaderProps) => {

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
    )
}

export default DesktopTopicHeader;