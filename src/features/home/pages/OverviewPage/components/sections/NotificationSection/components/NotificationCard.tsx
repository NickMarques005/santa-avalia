import React from "react";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import styles from "./NotificationCard.module.scss";
import { NotificationStructure } from "@/shared/types/features/notification/notification.types";
import {
  FaArrowsRotate,
  FaBell,
  FaCalendarDay,
  FaFileLines,
  FaMessage,
  FaUserPlus,
} from "react-icons/fa6";
import { IconType } from "react-icons";

export interface NotificationTypeConfig {
  icon: IconType;
  bg: string;
  accent: string; // cor da borda esquerda e detalhes
  label: string; // label do badge de tipo
}

const TYPE_CONFIG: Record<string, NotificationTypeConfig> = {
  chat: {
    icon: FaMessage,
    bg: "linear-gradient(135deg, #0e7490, #0891b2)",
    accent: "#0891b2",
    label: "Mensagem",
  },
  form: {
    icon: FaFileLines,
    bg: "linear-gradient(135deg, #be123c, #e11d48)",
    accent: "#e11d48",
    label: "Formulário",
  },
  event: {
    icon: FaCalendarDay,
    bg: "linear-gradient(135deg, #b45309, #d97706)",
    accent: "#d97706",
    label: "Evento",
  },
  solicitation: {
    icon: FaUserPlus,
    bg: "linear-gradient(135deg, #6d28d9, #7c3aed)",
    accent: "#7c3aed",
    label: "Solicitação",
  },
  update: {
    icon: FaArrowsRotate,
    bg: "linear-gradient(135deg, #065f46, #059669)",
    accent: "#059669",
    label: "Atualização",
  },
};

const FALLBACK: NotificationTypeConfig = {
  icon: FaBell,
  bg: "linear-gradient(135deg, #9f1239, #b91c1c)",
  accent: "#b91c1c",
  label: "Aviso",
};

interface NotificationCardProps {
  notification: NotificationStructure;
  onClick?: (n: NotificationStructure) => void;
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onClick,
}) => {
  const { title, message, createdAt, properties, new: isNew } = notification;
  const cfg = TYPE_CONFIG[properties.type] ?? FALLBACK;
  return (
    <div
      className={`${styles.card} ${isNew ? styles.cardNew : ""}`}
      style={
        {
          "--accent": cfg.accent,
        } as React.CSSProperties
      }
      onClick={() => onClick?.(notification)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onClick?.(notification)}
    >
      {/* Borda esquerda colorida */}
      <span className={styles.accentBar} />

      {/* Ícone */}
      <div
        className={styles.iconWrap}
        style={{
          background: cfg.bg,
        }}
      >
        {cfg.icon && <cfg.icon size={14} color="#fff" />}
        {isNew && <span className={styles.unreadDot} />}
      </div>

      {/* Conteúdo */}
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <span
              className={styles.typeBadge}
              style={{
                color: cfg.accent,
              }}
            >
              {cfg.label}
            </span>
            {isNew && <span className={styles.newPill}>Nova</span>}
          </div>
          <span className={styles.time}>
            {formatRelativeTimeFromNow(createdAt)}
          </span>
        </div>
        <div className={styles.messageContainer}>
          <span className={styles.title}>{title}</span>
          <p className={styles.message}>{message}</p>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
