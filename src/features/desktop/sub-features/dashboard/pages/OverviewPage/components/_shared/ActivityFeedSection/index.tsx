import React from "react";
import styles from "./activityFeedSection.module.css";
import { ActivityFeedItem } from "@/types/features/activity-feed/activityFeed";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useActivityFeedRedirect } from "@/shared/hooks/navigation/redirects/useActivityFeedRedirect";

interface Props {
    items: ActivityFeedItem[];
}

const ActivityFeedSection: React.FC<Props> = ({ items }) => {
    const { redirectToActivity } = useActivityFeedRedirect();

    const sorted = [...items].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return (
        <div className={styles.container}>
            <h3 className={styles.title}>Atividades Recentes</h3>
            <ul className={styles.list}>
                {sorted.map(item => {
                    const time = formatRelativeTimeFromNow(item.createdAt);
                    const isClickable = item.entityType && item.entityId;

                    return (
                        <li key={item._id} className={styles.item}>
                            <span className={styles.time}>{time}</span>
                            <span className={styles.divider} />
                            {isClickable ? (
                                <button
                                    className={styles.link}
                                    onClick={() =>
                                        redirectToActivity(item.entityType!, item.entityId!)
                                    }
                                >
                                    {item.message}
                                </button>
                            ) : (
                                <span className={styles.desc}>{item.message}</span>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default ActivityFeedSection;
