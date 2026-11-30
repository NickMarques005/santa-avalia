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
import { RiEarthLine } from "react-icons/ri";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import {
  LuAlarmClock,
  LuCalendarDays,
  LuExternalLink,
  LuLock,
  LuRadio,
  LuUsersRound,
} from "react-icons/lu";
import { formatEventDuration } from "@/features/events/helpers/eventPeriodFormat";
import { getScheduledEndAt } from "@/features/events/helpers/getScheduledEndAt.helper";
import { FiEdit3 } from "react-icons/fi";
import { MdOutlineTimer } from "react-icons/md";
import StatCard from "./components/StatCard";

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
  // Início/fim reais (com horário dos slots e prorrogação); o period só tem datas.
  const { mode, countdown } = useEventCountdown(
    eventView?.effectiveStartAt ?? eventView?.period?.startDate ?? null,
    getScheduledEndAt(eventView) ?? eventView?.period?.endDate ?? null,
  );

  if (!eventView) return null;

  const isPublished = !!eventView.isPublished;
  const status = eventView.status ?? (isPublished ? "upcoming" : "draft");
  const membersCount = eventView.memberCount ?? 0;

  const daysLabel = calcPeriodDuration(
    eventView.period?.startDate,
    eventView.period?.endDate,
  );
  // Horas somadas das sessões; sem sessões, cai pro total de dias.
  const hoursLabel = formatEventDuration(eventView.period);
  const durationLabel = hoursLabel ?? daysLabel ?? "Indefinida";
  const isSingleDay =
    !eventView.period?.endDate ||
    eventView.period.endDate === eventView.period.startDate;
  const durationSub = !hoursLabel
    ? "Total de duração do evento."
    : isSingleDay
      ? "Somando as sessões do dia."
      : `Somando as sessões dos ${daysLabel}.`;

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

  // "2d 4h", "10h 44min", "3min 12s" — no máximo duas unidades.
  let countdownLabel: string | null = null;
  if (showCountdown && !countdown.isFinished) {
    const parts = [
      countdown.days && `${countdown.days}d`,
      countdown.hours && `${countdown.hours}h`,
      countdown.minutes && `${countdown.minutes}min`,
      !countdown.days && !countdown.hours && `${countdown.seconds}s`,
    ].filter(Boolean);
    countdownLabel = parts.slice(0, 2).join(" ");
  }

  const publishedLabel = eventView.publishedAt
    ? formatDateCompactLabel(eventView.publishedAt)
    : null;

  // Etapas da barra do Agendamento: agendado → ao vivo → encerrado.
  const scheduleStep = isEventFinished(status)
    ? 3
    : isActive
      ? 2
      : status === "upcoming"
        ? 1
        : 0;
  const scheduleFooter =
    status === "cancelled"
      ? "Cancelado"
      : isActive
        ? "Acontecendo agora"
        : isEventFinished(status)
          ? "Finalizado"
          : isScheduled
            ? "Confirmado"
            : "Pendente";

  const vacancies = eventView.availableVacancies;
  const capacity = vacancies != null ? membersCount + vacancies : null;
  const capacityPercent = capacity
    ? Math.min(100, Math.round((membersCount / capacity) * 100))
    : null;

  return (
    <div className={styles.statsGridWrapper}>
      <div className={styles.statsGrid}>
        <StatCard
          tone={isPublished ? "accent" : "muted"}
          icon={isPublished ? <RiEarthLine /> : <FiEdit3 />}
          label="Status"
          value={isPublished ? "Publicado" : "Rascunho"}
          subtitle={
            isPublished
              ? "Evento publicado e visível para o público."
              : "Evento ainda não publicado."
          }
          footerText={
            isPublished
              ? publishedLabel
                ? `Publicado em ${publishedLabel}`
                : "Aberto ao público"
              : "Visível só para membros"
          }
          footerAside={
            eventView.hasPublicPage ? (
              <a
                href={eventViewPath(eventView.slug)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.footerBadge} ${styles.badgeSuccess} ${styles.badgeLink}`}
              >
                Página pública
                <LuExternalLink size={11} />
              </a>
            ) : isPublished ? (
              <span className={`${styles.footerBadge} ${styles.badgeMuted}`}>
                <LuLock size={11} />
                Só membros
              </span>
            ) : (
              <span className={`${styles.footerBadge} ${styles.badgeMuted}`}>
                <LuLock size={11} />
                Privado
              </span>
            )
          }
        />

        <StatCard
          tone={isActive ? "live" : "accent"}
          icon={isActive ? <LuRadio /> : <TbCalendarCheck />}
          label="Agendamento"
          value={SCHEDULE_LABEL[status] ?? "Agendado"}
          subtitle={SCHEDULE_SUB[status] ?? "Consulte as datas do evento."}
          footerTrack={
            <div
              className={styles.segmentTrack}
              data-cancelled={status === "cancelled" || undefined}
              role="img"
              aria-label={`Etapa ${scheduleStep} de 3: ${scheduleFooter}`}
            >
              {[1, 2, 3].map((step) => (
                <span
                  key={step}
                  className={styles.segment}
                  data-filled={step <= scheduleStep || undefined}
                  data-live={(isActive && step === 2) || undefined}
                />
              ))}
            </div>
          }
          footerText={scheduleFooter}
          footerAside={
            <span className={styles.footerValue}>{scheduleStep}/3</span>
          }
        />

        <StatCard
          icon={<LuAlarmClock />}
          label="Duração"
          value={durationLabel}
          subtitle={durationSub}
          footerText={
            countdownLabel ? (
              <>
                <MdOutlineTimer size={15} />
                {countdownTitle}
              </>
            ) : (
              <>
                <LuCalendarDays size={13} />
                {dateRange}
              </>
            )
          }
          footerAside={
            countdownLabel ? (
              <span
                className={`${styles.footerBadge} ${styles.badgeAccent} ${styles.tabular}`}
              >
                {countdownLabel}
              </span>
            ) : (
              daysLabel && (
                <span className={`${styles.footerBadge} ${styles.badgeMuted}`}>
                  {daysLabel}
                </span>
              )
            )
          }
        />

        <StatCard
          icon={<LuUsersRound />}
          label="Participantes"
          value={membersLabel}
          subtitle="Usuários confirmados neste evento."
          footerTrack={
            capacityPercent != null && (
              <div className={styles.capacityTrack} aria-hidden="true">
                <span style={{ width: `${capacityPercent}%` }} />
              </div>
            )
          }
          footerText={
            capacity != null
              ? `${membersCount} de ${capacity} vagas`
              : `${membersCount} ${membersCount === 1 ? "confirmado" : "confirmados"}`
          }
          footerAside={
            capacityPercent != null ? (
              <span className={`${styles.footerValue} ${styles.tabular}`}>
                {capacityPercent}%
              </span>
            ) : (
              <span
                className={`${styles.footerBadge} ${eventView.isOpenForRegistration ? styles.badgeSuccess : styles.badgeMuted}`}
              >
                {eventView.isOpenForRegistration
                  ? "Inscrições abertas"
                  : "Inscrições fechadas"}
              </span>
            )
          }
        />
      </div>
    </div>
  );
};

export default EventStatsSection;
