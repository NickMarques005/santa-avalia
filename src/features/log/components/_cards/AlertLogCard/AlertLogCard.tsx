import React from "react";
import {
    LuShieldAlert,
    LuTriangleAlert,
    LuInfo,
    LuBug,
    LuFileText,
    LuClipboardList,
    LuCalendarDays,
    LuInbox,
    LuKeyRound,
    LuBell,
} from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import {
    SystemLog,
    LogLevel,
    LogContext,
    NotificationChannel,
} from "@/features/log/types/log.types";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./AlertLogCard.module.scss";

const LEVEL_BUBBLE_CONFIG: Record<
    LogLevel,
    { color: string; bg: string; border: string; icon: React.FC<{ size?: number }> }
> = {
    error: { color: "#fff8f8", bg: "#e90000", border: "#fecaca", icon: LuShieldAlert },
    warn:  { color: "#fffdf8", bg: "#e98c00", border: "#fde68a", icon: LuTriangleAlert },
    info:  { color: "#f8fbff", bg: "#0075e9", border: "#bfdbfe", icon: LuInfo },
    debug: { color: "#f6f6f6", bg: "#999999", border: "#e2e8f0", icon: LuBug },
};

const LEVEL_BADGE_CONFIG: Record<
    LogLevel,
    { label: string; color: string; border: string; darkColor: string }
> = {
    error: { label: "ERROR", color: "#ef4444", border: "#fca5a5", darkColor: "#b91c1c" },
    warn:  { label: "WARN",  color: "#f59e0b", border: "#fcd34d", darkColor: "#b45309" },
    info:  { label: "INFO",  color: "#3b82f6", border: "#93c5fd", darkColor: "#1d4ed8" },
    debug: { label: "DEBUG", color: "#94a3b8", border: "#cbd5e1", darkColor: "#475569" },
};

const LEVEL_ACCENT: Record<LogLevel, string> = {
    error: "#ef4444",
    warn:  "#f59e0b",
    info:  "#3b82f6",
    debug: "#cbd5e1",
};

const CONTEXT_CONFIG: Record<
    LogContext,
    { label: string; icon: React.FC<{ size?: number }> }
> = {
    form:           { label: "Formulário",   icon: LuFileText },
    evaluation:     { label: "Avaliação",    icon: LuClipboardList },
    event:          { label: "Evento",       icon: LuCalendarDays },
    solicitation:   { label: "Solicitação",  icon: LuInbox },
    user:           { label: "Usuário",      icon: FaRegUser },
    authentication: { label: "Autenticação", icon: LuKeyRound },
    notification:   { label: "Notificação",  icon: LuBell },
};

const ACTION_LABELS: Record<string, string> = {
    create_form:          "Formulário criado",
    update_form:          "Formulário atualizado",
    publish_form:         "Formulário publicado",
    archive_form:         "Formulário arquivado",
    delete_form:          "Formulário excluído",
    start_evaluation:     "Avaliação iniciada",
    submit_evaluation:    "Avaliação submetida",
    update_evaluation:    "Avaliação atualizada",
    delete_evaluation:    "Avaliação excluída",
    create_event:         "Evento criado",
    update_event:         "Evento atualizado",
    publish_event:        "Evento publicado",
    close_event:          "Evento encerrado",
    delete_event:         "Evento excluído",
    create_solicitation:  "Solicitação criada",
    approve_solicitation: "Solicitação aprovada",
    reject_solicitation:  "Solicitação rejeitada",
    cancel_solicitation:  "Solicitação cancelada",
    create_user:          "Usuário criado",
    update_user:          "Usuário atualizado",
    delete_user:          "Usuário excluído",
    reset_password:       "Senha redefinida",
    login:                "Login realizado",
    logout:               "Logout realizado",
    send_notification:    "Notificação enviada",
    read_notification:    "Notificação lida",
    delete_notification:  "Notificação excluída",
};

const CHANNEL_LABELS: Record<NotificationChannel, string> = {
    email:  "email",
    push:   "push",
    socket: "app",
};

function buildMeta(log: SystemLog): { primary: string; secondary?: string } | null {
    switch (log.context) {
        case "form": {
            const d = log.details;
            const version = d.version != null ? ` · v${d.version}` : "";
            return { primary: d.formTitle, secondary: `Formulário${version}` };
        }
        case "evaluation": {
            const d = log.details;
            return {
                primary: d.eventTitle,
                secondary: d.participantName ? `Participante: ${d.participantName}` : undefined,
            };
        }
        case "event": {
            const d = log.details;
            return {
                primary: d.eventTitle,
                secondary: d.participantCount != null ? `${d.participantCount} participantes` : undefined,
            };
        }
        case "solicitation": {
            const d = log.details;
            return {
                primary: d.solicitationType,
                secondary: d.requesterName ? `Por: ${d.requesterName}` : undefined,
            };
        }
        case "user": {
            const d = log.details;
            return { primary: d.userName, secondary: d.email ?? d.role };
        }
        case "authentication": {
            const d = log.details;
            const parts = [d.ip, d.device].filter(Boolean).join(" · ");
            return { primary: d.userName, secondary: parts || undefined };
        }
        case "notification": {
            const d = log.details;
            const channel = d.channel ? CHANNEL_LABELS[d.channel] : undefined;
            return {
                primary: `Para: ${d.recipient}`,
                secondary: channel ? `via ${channel}` : undefined,
            };
        }
        default:
            return null;
    }
}

interface AlertLogCardProps {
    log: SystemLog;
}

const AlertLogCard: React.FC<AlertLogCardProps> = ({ log }) => {
    const bubbleCfg  = LEVEL_BUBBLE_CONFIG[log.level];
    const badgeCfg   = LEVEL_BADGE_CONFIG[log.level];
    const contextCfg = CONTEXT_CONFIG[log.context];
    const meta       = buildMeta(log);
    const accent     = LEVEL_ACCENT[log.level];

    const LevelIcon   = bubbleCfg.icon;
    const ContextIcon = contextCfg.icon;
    const actionLabel = ACTION_LABELS[log.action] ?? log.action;

    return (
        <div
            className={styles.card}
            style={{ borderColor: bubbleCfg.border }}
        >
            <div
                className={styles.accentBar}
                style={{ background: accent }}
                aria-hidden
            />

            <div className={styles.body}>
                <div className={styles.contextRow}>
                    <span className={styles.contextChip}>
                        <ContextIcon size={13} />
                        {contextCfg.label}
                    </span>
                    <span
                        className={styles.levelBadge}
                        style={{
                            color:       badgeCfg.color,
                            borderColor: badgeCfg.border,
                        }}
                    >
                        {badgeCfg.label}
                    </span>
                </div>
                <div className={styles.mainRow}>
                    <div
                        className={styles.levelBubble}
                        style={{
                            background:  bubbleCfg.bg,
                            borderColor: bubbleCfg.border,
                            color:       bubbleCfg.color,
                        }}
                    >
                        <LevelIcon size={20} />
                    </div>

                    <div className={styles.titleBlock}>
                        <span
                            className={styles.actionTitle}
                            style={{ color: badgeCfg.darkColor }}
                        >
                            {actionLabel}
                        </span>

                        {meta && (
                            <div className={styles.metaLine}>
                                <span className={styles.metaPrimary}>{meta.primary}</span>
                                {meta.secondary && (
                                    <>
                                        <span className={styles.metaSep}>·</span>
                                        <span className={styles.metaSecondary}>{meta.secondary}</span>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    <span className={styles.timestamp}>
                        {formatRelativeTimeFromNow(log.timestamp)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AlertLogCard;