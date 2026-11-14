import React from "react";
import {
  LuUsers,
  LuFolderOpen,
  LuCalendarDays,
  LuTriangleAlert,
  LuClock,
  LuCalendarX,
  LuHourglass,
  LuMegaphone,
} from "react-icons/lu";
import styles from "./AdminEventSliderCard.module.scss";
import { AdminEventItem } from "@/features/events/types/event.item.types";
import { EVENT_STATUS_CONFIG } from "@/shared/constants/component/event-status.map.labels";
import CardLink from "@/shared/components/controls/toggle/link/CardLink";

interface AdminEventSliderCardProps {
  event: AdminEventItem;
  to: string;
}

// Rótulos das regras de atenção do Painel (backend: classifyEventAttention), na ordem de urgência.
const ALERT_CONFIG = {
  late_start: {
    label: "Atrasado para iniciar",
    icon: LuCalendarX,
    className: "alertLateStart",
  },
  ending_soon: {
    label: "Encerrando em breve",
    icon: LuClock,
    className: "alertEndingSoon",
  },
  low_progress: {
    label: "Progresso abaixo do esperado",
    icon: LuTriangleAlert,
    className: "alertLowProgress",
  },
  overdue_evaluations: {
    label: "Avaliações atrasadas",
    icon: LuHourglass,
    className: "alertOverdue",
  },
  results_pending: {
    label: "Resultados não divulgados",
    icon: LuMegaphone,
    className: "alertResultsPending",
  },
} as const;

interface ProgressBarProps {
  completed: number;
  total: number;
  alertType?: AdminEventItem["alertType"];
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  completed,
  total,
  alertType,
}) => {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const barClass =
    alertType === "ending_soon"
      ? styles.barEndingSoon
      : alertType === "low_progress"
        ? styles.barLowProgress
        : styles.barHealthy;

  return (
    <div className={styles.progressWrap}>
      <div className={styles.progressMeta}>
        <span className={styles.progressLabel}>Avaliações</span>
        <span className={styles.progressCount}>
          {completed}/{total}
        </span>
      </div>
      <div className={styles.progressTrack}>
        <div
          className={`${styles.progressFill} ${barClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

const AdminEventSliderCard: React.FC<AdminEventSliderCardProps> = ({
  event,
  to,
}) => {
  const statusConfig = EVENT_STATUS_CONFIG[event.status];
  const hasImage = !!event.imageUrl;
  const alert = event.alertType && event.alertType in ALERT_CONFIG
    ? ALERT_CONFIG[event.alertType as keyof typeof ALERT_CONFIG]
    : null;
  const AlertIcon = alert?.icon;
  const showProgress =
    event.evaluationProgress &&
    event.status !== "draft" &&
    event.evaluationProgress.total > 0;

  return (
    <CardLink
      to={to}
      linkLabel={`Gerenciar evento ${event.name}`}
      className={styles.cardLink}
    >
      {/* ── Image ── */}
      <div className={styles.imageSection}>
        {hasImage ? (
          <img
            src={event.imageUrl!}
            alt={event.name}
            className={styles.image}
          />
        ) : (
          <div className={styles.imagePlaceholder}>
            <div className={styles.iconWrapper}>
              <LuCalendarDays size={32} color="currentColor" />
            </div>
          </div>
        )}
        <div className={styles.imageOverlay} />
        <span
          className={styles.statusBadge}
          style={{ color: statusConfig.color, background: statusConfig.bg }}
        >
          {statusConfig.label}
        </span>
      </div>

      {/* ── Content ── */}
      <div className={styles.content}>
        {/* Alert banner */}
        {alert && AlertIcon && (
          <div className={`${styles.alertBanner} ${styles[alert.className]}`}>
            <AlertIcon size={14} />
            <span>{alert.label}</span>
          </div>
        )}

        <h3 className={styles.title} title={event.name}>
          {event.name}
        </h3>

        <p className={styles.period}>
          <LuCalendarDays size={11} />
          {event.periodLabel}
        </p>

        {/* Progress bar */}
        {showProgress && (
          <ProgressBar
            completed={event.evaluationProgress!.completed}
            total={event.evaluationProgress!.total}
            alertType={event.alertType}
          />
        )}

        {/* Stats */}
        <div className={styles.stats}>
          <span className={styles.stat}>
            <LuFolderOpen size={12} />
            {event.projectCount ?? 0}
            <span className={styles.statLabel}>projetos</span>
          </span>
          <span className={styles.statDivider} />
          <span className={styles.stat}>
            <LuUsers size={12} />
            {event.memberCount ?? 0}
            <span className={styles.statLabel}>aval.</span>
          </span>
        </div>
      </div>
    </CardLink>
  );
};

export default AdminEventSliderCard;
