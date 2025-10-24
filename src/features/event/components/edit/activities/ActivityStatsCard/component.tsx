import React from "react";
import styles from "./ActivityStatsCard.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { EventActivityScope } from "@/shared/types/features/activity/activity.types";
import { eventActivityScopeIconMap } from "@/shared/constants/component/activity.map.icons";
import { groupActivitiesByScope } from "../../../../hooks/edit/activity.utils";
import { ActivityStatsCardProps } from "./types";

const scopeLabels: Record<EventActivityScope, string> = {
    project: "Projetos",
    evaluation: "Avaliações",
    "manage-user": "Usuários",
    form: "Formulários",
    "form-builder": "Construtores",
    chat: "Chat",
    "event-settings": "Configurações",
    resource: "Recursos",
    report: "Relatórios",
};

const ActivityStatsCard: React.FC<ActivityStatsCardProps> = ({
    activities,
    className,
}) => {
    const groupedByScope = groupActivitiesByScope(activities);

    const stats = Object.entries(groupedByScope)
        .map(([scope, items]) => ({
            scope: scope as EventActivityScope,
            count: items.length,
            unread: items.filter((item) => !item.isRead).length,
        }))
        .sort((a, b) => b.count - a.count);

    if (stats.length === 0) {
        return null;
    }

    return (
        <div className={`${styles.container} ${className || ""}`}>
            <div className={styles.grid}>
                {stats.map((stat) => {
                    const iconInfo = eventActivityScopeIconMap[stat.scope] ?? {
                        name: "FaBell",
                        bgClass: "bgDefault"
                      };

                    return (
                        <div key={stat.scope} className={styles.statCard}>
                            <div className={`${styles.iconContainer} ${styles[iconInfo.bgClass]}`}>
                                <BaseIcon name={iconInfo.name} size={18} color="#ffffff" />
                            </div>
                            <div className={styles.info}>
                                <span className={styles.label}>{scopeLabels[stat.scope]}</span>
                                <div className={styles.counts}>
                                    <span className={styles.total}>{stat.count}</span>
                                    {stat.unread > 0 && (
                                        <span className={styles.unread}>• {stat.unread} novas</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ActivityStatsCard;