import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import styles from "./DesktopTopicHeader.module.scss";
import { DesktopTopicHeaderProps } from "./types";

const DesktopTopicHeader = ({
    title,
    description,
    children
}: DesktopTopicHeaderProps) => {

    const { isTabletOrLarger } = useResponsive();

    return (
        <div className={styles.header}>
            <div className={styles.infoContainer}>
                <h2>{title}</h2>
                {description && isTabletOrLarger && (
                    <div className={styles.infoDescription}>
                        <span>{description}</span>
                    </div>
                )}
            </div>
            {children && (
                <>
                    <div className={styles.actionsContainer}>
                        {children}
                    </div>
                </>
            )}
        </div>
    )
}

export default DesktopTopicHeader;