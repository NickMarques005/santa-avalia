import React from "react";
import { LuActivity } from "react-icons/lu";
import {
    LOG_ACTION_LABELS,
    LOG_CONTEXT_LABELS,
    LOG_LEVEL_CONFIG,
} from "@/shared/constants/component/log-status.map.labels";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./AdminLogInlineCard.module.scss";
import { SystemLog } from "@/shared/types/features/logs/log.types";

interface AdminLogInlineCardProps {
    log: SystemLog;
}

const AdminLogInlineCard: React.FC<AdminLogInlineCardProps> = ({ log }) => {
    const levelCfg = LOG_LEVEL_CONFIG[log.level];
    const contextLabel = LOG_CONTEXT_LABELS[log.context] ?? log.context;
    const actionLabel = LOG_ACTION_LABELS[log.action] ?? log.action;

    return (
        <div className={styles.card}>
            <span
                className={styles.levelBadge}
                style={{
                    color: levelCfg.color,
                    background: levelCfg.bg,
                    borderColor: levelCfg.border,
                }}
            >
                <LuActivity size={9} />
                {levelCfg.label}
            </span>

            <div className={styles.content}>
                <span className={styles.action}>{actionLabel}</span>
                <span className={styles.contextBadge}>{contextLabel}</span>
            </div>

            <span className={styles.time}>
                {formatRelativeTimeFromNow(log.timestamp)}
            </span>
        </div>
    );
};

export default AdminLogInlineCard;