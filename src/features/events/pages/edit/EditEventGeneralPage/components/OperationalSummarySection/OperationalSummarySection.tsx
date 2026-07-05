import React from "react";
import clsx from "clsx";
import {
  FaBan,
  FaBell,
  FaClock,
  FaListCheck,
  FaCircleCheck,
  FaPlay,
  FaCalendarDays,
  FaFileLines,
} from "react-icons/fa6";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import styles from "./OperationalSummarySection.module.scss";
import { OperationalSummarySectionProps } from "./types";

interface StatusCfg {
  label: string;
  desc: string;
  badgeCls: string;
  iconCls: string;
  Icon: React.ElementType;
}

const STATUS_CONFIG: Record<string, StatusCfg> = {
  cancelled: {
    label: "Cancelado",
    desc: "Evento cancelado",
    badgeCls: styles.badgeCancelled,
    iconCls: styles.iconCancelled,
    Icon: FaBan,
  },
  completed: {
    label: "Concluído",
    desc: "Encerrado com sucesso",
    badgeCls: styles.badgeCompleted,
    iconCls: styles.iconCompleted,
    Icon: FaCircleCheck,
  },
  in_progress: {
    label: "Em Andamento",
    desc: "Avaliações em curso",
    badgeCls: styles.badgeInProgress,
    iconCls: styles.iconInProgress,
    Icon: FaPlay,
  },
  upcoming: {
    label: "Agendado",
    desc: "Evento ainda não iniciado",
    badgeCls: styles.badgeScheduled,
    iconCls: styles.iconScheduled,
    Icon: FaCalendarDays,
  },
  draft: {
    label: "Rascunho",
    desc: "Aguardando configurações",
    badgeCls: styles.badgeDraft,
    iconCls: styles.iconDraft,
    Icon: FaFileLines,
  },
};

const RING_CIRCUMFERENCE = 100.53;

const OperationalSummarySection: React.FC<OperationalSummarySectionProps> = ({
  event,
  pendingTasksCount,
  unreadActivitiesCount,
  progress,
  completedTaskCount,
  totalTaskCount,
}) => {
  const { label, desc, badgeCls, iconCls, Icon } =
    STATUS_CONFIG[event.status ?? "draft"] ?? STATUS_CONFIG.draft;

  const getRelativeTime = (iso: string) => {
    const diff = Date.now() - new Date(iso).getTime();
    const min = Math.floor(diff / 60_000);
    if (min < 60) return `Há ${min}min`;
    const h = Math.floor(min / 60);
    if (h < 24) return `Há ${h}h`;
    return `Há ${Math.floor(h / 24)}d`;
  };

  const updatedAt = event.updatedAt
    ? getRelativeTime(event.updatedAt)
    : "Recentemente";

  const phaseDots = Array.from(
    { length: totalTaskCount },
    (_, i) => i < completedTaskCount,
  );
  const ringFill = (progress / 100) * RING_CIRCUMFERENCE;

  return (
    <PageSectionCard title="Resumo Operacional">
      <div className={styles.inner}>
        <div className={styles.metricsGrid}>
          {/* ── Progresso ── */}
          <div className={styles.metricCard}>
            <div className={styles.ringWrapper}>
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <defs>
                  <linearGradient
                    id="ops-ring-grad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#fb923c" />
                  </linearGradient>
                </defs>
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="#f3f4f6"
                  strokeWidth="3.5"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="url(#ops-ring-grad)"
                  strokeWidth="3.5"
                  strokeDasharray={`${ringFill} ${RING_CIRCUMFERENCE}`}
                  strokeLinecap="round"
                  transform="rotate(-90 20 20)"
                />
              </svg>
              <span className={styles.ringPct}>{progress}%</span>
            </div>

            <div className={styles.cardBody}>
              <span className={styles.cardValue}>{progress}%</span>
              <span className={styles.cardLabel}>Progresso Geral</span>
              <span className={styles.cardSub}>
                {completedTaskCount} de {totalTaskCount} etapas
              </span>
              <div className={styles.phaseDots} aria-hidden="true">
                {phaseDots.map((done, i) => (
                  <span
                    key={i}
                    className={clsx(
                      styles.phaseDot,
                      done && styles.phaseDotDone,
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Tarefas ── */}
          <div className={styles.metricCard}>
            <div className={clsx(styles.iconWrapper, styles.iconTask)}>
              <FaListCheck size={20} />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardValue}>{pendingTasksCount}</span>
              <span className={styles.cardLabel}>Tarefas Pendentes</span>
              <span className={styles.cardSub}>Aguardando conclusão</span>
            </div>
          </div>

          {/* ── Notificações ── */}
          <div className={styles.metricCard}>
            <div className={clsx(styles.iconWrapper, styles.iconActivity)}>
              <FaBell size={20} />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardValue}>{unreadActivitiesCount}</span>
              <span className={styles.cardLabel}>Notificações</span>
              <span className={styles.cardSub}>Atividades não lidas</span>
            </div>
          </div>

          {/* ── Status ── */}
          <div className={styles.metricCard}>
            <div className={clsx(styles.iconWrapper, iconCls)}>
              <Icon size={20} />
            </div>
            <div className={styles.cardBody}>
              <span className={clsx(styles.statusBadge, badgeCls)}>
                {label}
              </span>
              <span className={styles.cardLabel}>Status do Evento</span>
              <span className={styles.cardSub}>{desc}</span>
            </div>
          </div>

          {/* ── Última atualização ── */}
          <div className={styles.metricCard}>
            <div className={clsx(styles.iconWrapper, styles.iconUpdate)}>
              <FaClock size={20} />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.cardValue}>{updatedAt}</span>
              <span className={styles.cardLabel}>Última Atualização</span>
              <span className={styles.cardSub}>Salvo automaticamente</span>
            </div>
          </div>
        </div>
      </div>
    </PageSectionCard>
  );
};

export default OperationalSummarySection;
