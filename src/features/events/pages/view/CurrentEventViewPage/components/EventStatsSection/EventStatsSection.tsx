import { isEventFinished } from "@/features/events/types/event.structure.types";
import React from "react";
import styles from "./EventStatsSection.module.scss";
import type { EventViewData } from "@/features/events/types/event.view.types";
import useEventCountdown from "@/features/events/hooks/useEventCountdown";
import {
  formatDateCompactLabel,
  calcPeriodDuration,
} from "@/shared/utils/date/formatDate";
import { TbCalendarCheck } from "react-icons/tb";
import { RiCheckboxCircleFill, RiEarthLine } from "react-icons/ri";
import { LuAlarmClock, LuUsersRound } from "react-icons/lu";
import { FiEdit3 } from "react-icons/fi";
import { FcCalendar } from "react-icons/fc";

interface EventStatsSectionProps {
  eventView: EventViewData | null;
}

const SCHEDULE_LABEL: Record<string, string> = {
  in_progress: "Em andamento",
  upcoming: "Evento agendado",
  closed: "Encerrado",
  completed: "Concluído",
  cancelled: "Cancelado",
  draft: "Não agendado",
};

const SCHEDULE_SUB: Record<string, string> = {
  in_progress: "Evento em progresso agora.",
  upcoming: "Programado e confirmado no sistema.",
  closed: "Evento já encerrado.",
  completed: "Evento encerrado e concluído.",
  cancelled: "Evento cancelado.",
  draft: "Evento ainda sem data definida.",
};

const EventStatsSection: React.FC<EventStatsSectionProps> = ({ eventView }) => {
  const { mode, countdown } = useEventCountdown(
    eventView?.period?.startDate ?? null,
    eventView?.period?.endDate ?? null,
  );

  if (!eventView) return null;

  const isPublished = !!eventView.isPublished;
  const status = eventView.status ?? (isPublished ? "upcoming" : "draft");
  const membersCount = eventView.memberCount ?? 0;

  // calcPeriodDuration retorna "N dias" ou null se datas insuficientes
  const durationLabel =
    calcPeriodDuration(
      eventView.period?.startDate,
      eventView.period?.endDate,
    ) ?? "Indefinida";

  const startStr = formatDateCompactLabel(eventView.period?.startDate);
  const endStr = formatDateCompactLabel(eventView.period?.endDate);
  const dateRange = endStr
    ? `${startStr} — ${endStr}`
    : startStr || "Data não definida";

  const membersLabel =
    membersCount === 0
      ? "Nenhum"
      : membersCount === 1
        ? "1 membro"
        : `${membersCount} membros`;

  const isScheduled = status !== "draft";
  const isActive = status === "in_progress";
  const showCountdown =
    (status === "upcoming" || status === "in_progress") && countdown;

  const countdownTitle = mode === "untilEnd" ? "Encerra em" : "Início em";

  const countdownParts: { value: number; label: string }[] = [];
  if (showCountdown && !countdown.isFinished) {
    if (countdown.days)
      countdownParts.push({
        value: countdown.days,
        label: countdown.days === 1 ? "dia" : "dias",
      });
    if (countdown.hours)
      countdownParts.push({
        value: countdown.hours,
        label: countdown.hours === 1 ? "hora" : "horas",
      });
    if (countdown.minutes)
      countdownParts.push({
        value: countdown.minutes,
        label: countdown.minutes === 1 ? "min" : "min",
      });
    if (!countdown.days && !countdown.hours)
      countdownParts.push({ value: countdown.seconds, label: "seg" });
  }

  return (
    <div className={styles.statsGridWrapper}>
      <div className={styles.statsGrid}>
        {/* Status de publicação */}
        <article className={styles.statCard}>
          <div className={styles.cardHeader}>
            <div
              className={`${styles.iconBox} ${isPublished ? styles.iconAccent : styles.iconMuted}`}
            >
              {isPublished ? <RiEarthLine size={16} /> : <FiEdit3 size={16} />}
            </div>
            <span className={styles.cardLabel}>Status</span>
          </div>
          <div className={styles.cardBody}>
            <h1 className={styles.cardValue}>
              {isPublished ? "Publicado" : "Rascunho"}
            </h1>
            <div className={styles.cardSubtitle}>
              {isPublished
                ? "Evento publicado e visível para o público."
                : "Evento ainda não publicado."}
            </div>
          </div>
          <div className={styles.cardFooter}>
            <span
              className={`${styles.footerBadge} ${isPublished ? styles.badgeSuccess : styles.badgeMuted}`}
            >
              {isPublished ? (
                <>
                  <RiCheckboxCircleFill size={11} />
                  Acessível
                </>
              ) : (
                "Não publicado"
              )}
            </span>
          </div>
        </article>

        {/* Agendamento */}
        <article className={styles.statCard}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconBox} ${styles.iconAccent}`}>
              <TbCalendarCheck />
            </div>
            <span className={styles.cardLabel}>Agendamento</span>
          </div>
          <div className={styles.cardBody}>
            <h1 className={styles.cardValue}>
              {SCHEDULE_LABEL[status] ?? "Agendado"}
            </h1>
            <div className={styles.cardSubtitle}>
              {SCHEDULE_SUB[status] ?? "Consulte as datas do evento."}
            </div>
          </div>
          <div className={styles.cardFooter}>
            <div className={styles.progressDots}>
              <span className={`${styles.dot} ${styles.dotFilled}`} />
              <span
                className={`${styles.dot} ${isScheduled ? styles.dotFilled : styles.dotEmpty}`}
              />
              <span
                className={`${styles.dot} ${isActive || isEventFinished(status) ? styles.dotFilled : styles.dotEmpty}`}
              />
            </div>
            <span className={styles.footerText}>
              {status === "cancelled"
                ? "Cancelado"
                : isEventFinished(status)
                  ? "Finalizado"
                  : isScheduled
                    ? "Confirmado"
                    : "Pendente"}
            </span>
          </div>
        </article>

        {/* Duração */}
        <article className={styles.statCard}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconBox} ${styles.iconAccent}`}>
              <LuAlarmClock />
            </div>
            <span className={styles.cardLabel}>Duração</span>
          </div>
          <div className={styles.cardBody}>
            <h1 className={styles.cardValue}>{durationLabel}</h1>
            <div className={styles.cardSubtitle}>
              Total de duração do evento.
            </div>
          </div>
          <div className={styles.cardFooter}>
            {countdownParts.length > 0 ? (
              <div
                className={styles.countdownRow}
                aria-live="polite"
                aria-label={countdownTitle}
              >
                <span className={styles.countdownTitle}>{countdownTitle}:</span>
                {countdownParts.map((p, i) => (
                  <span key={i} className={styles.countdownChip}>
                    <span className={styles.countdownNum}>{p.value}</span>
                    <span className={styles.countdownUnit}>{p.label}</span>
                  </span>
                ))}
              </div>
            ) : (
              <span className={styles.footerText}>
                <FcCalendar size={14} /> {dateRange}
              </span>
            )}
          </div>
        </article>

        {/* Participantes */}
        <article className={styles.statCard}>
          <div className={styles.cardHeader}>
            <div className={`${styles.iconBox} ${styles.iconAccent}`}>
              <LuUsersRound />
            </div>
            <span className={styles.cardLabel}>Participantes</span>
          </div>
          <div className={styles.cardBody}>
            <h1 className={styles.cardValue}>{membersLabel}</h1>
            <div className={styles.cardSubtitle}>
              Usuários confirmados neste evento.
            </div>
          </div>
          <div className={styles.cardFooter}>
            <span className={styles.footerText}>
              {membersCount} confirmados
            </span>
            {membersCount > 0 && (
              <span className={`${styles.footerBadge} ${styles.badgeSuccess}`}>
                100%
              </span>
            )}
          </div>
        </article>
      </div>
    </div>
  );
};

export default EventStatsSection;
