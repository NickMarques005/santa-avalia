import React from "react";
import { Link } from "react-router-dom";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./ActivityFeedCard.module.scss";
import { getActivityFeedIcon } from "@/features/home/helpers/getActivityFeedIcon";
import MarkupText from "@shared/components/display/text/MarkupText";

export interface ActivityFeedItem {
    id: string | number;
    message: string;
    createdAt: string;
    /** Tipo da entidade (escopo da atividade) — define o ícone. */
    iconType?: string;
    /** Destino ao clicar; null/ausente = item não clicável. */
    to?: string | null;
}

interface ActivityFeedCardProps {
    item: ActivityFeedItem;
    isLast: boolean;
}

const ActivityFeedCard: React.FC<ActivityFeedCardProps> = ({ item, isLast }) => {
    const icon = getActivityFeedIcon(item.iconType);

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

                {item.to ? (
                    <Link to={item.to} className={styles.messageLink}>
                        <MarkupText message={item.message} />
                    </Link>
                ) : (
                    <span className={styles.message}><MarkupText message={item.message} /></span>
                )}
            </div>
        </li>
    );
};

export default ActivityFeedCard;