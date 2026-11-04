import React from "react";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useActivityFeedRedirect } from "@/shared/hooks/navigation/redirects/useActivityFeedRedirect";
import styles from "./ActivityFeedCard.module.scss";
import { getActivityFeedIcon } from "@/features/home/helpers/getActivityFeedIcon";
import ActivityMessage from "@/features/activities/components/ActivityMessage";

export interface ActivityFeedItem {
    id: string | number;
    message: string;
    createdAt: string;
    entity?: { type: string; id: string; label?: string };
}

interface ActivityFeedCardProps {
    item: ActivityFeedItem;
    isLast: boolean;
}

const ActivityFeedCard: React.FC<ActivityFeedCardProps> = ({ item, isLast }) => {
    const { redirectToActivity } = useActivityFeedRedirect();
    const isClickable = Boolean(item.entity?.type && item.entity?.id);
    const icon = getActivityFeedIcon(item.entity?.type);

    return (
        <li className={styles.item}>
            {/* Timeline visual */}
            <div className={styles.timelineCol}>
                <div className={styles.iconWrap}>
                    {icon}
                </div>
                {!isLast && <span className={styles.line} />}
            </div>

            {/* Conteúdo */}
            <div className={styles.body}>
                <span className={styles.time}>
                    {formatRelativeTimeFromNow(item.createdAt)}
                </span>

                {isClickable ? (
                    <span
                        className={styles.messageLink}
                        onClick={() => redirectToActivity(item.entity!.type, item.entity!.id)}
                    >
                        <ActivityMessage message={item.message} />
                    </span>
                ) : (
                    <span className={styles.message}><ActivityMessage message={item.message} /></span>
                )}
            </div>
        </li>
    );
};

export default ActivityFeedCard;