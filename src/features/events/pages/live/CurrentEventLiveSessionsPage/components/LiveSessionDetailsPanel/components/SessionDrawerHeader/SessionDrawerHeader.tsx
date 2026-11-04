import React from "react";
import clsx from "clsx";
import {
  TbAlertTriangle,
  TbCalendar,
  TbClipboardList,
  TbClock,
  TbFolder,
  TbMapPin,
  TbX,
} from "react-icons/tb";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import type { OccurrenceTemporalState } from "@/features/events/types/event.live.evaluation.types";
import { TEMPORAL_STATE_META } from "../../constants/temporalState.constants";
import {
  buildSessionTimeLine,
  formatSessionClock,
  formatSessionShortDate,
} from "./helpers/sessionHeaderTime.helper";
import styles from "./SessionDrawerHeader.module.scss";

interface SessionDrawerHeaderProps {
  status: OccurrenceTemporalState;
  eyebrow?: string;
  title: string;
  titleId: string;
  startsAt: string;
  endsAt: string;
  now: Date;
  timezone: string;
  location?: string;
  projectsCount: number;
  evaluationsDone: number;
  evaluationsTotal: number;
  overdueCount?: number;
  notEvaluatedCount?: number;
  onClose?: () => void;
}

// Cabeçalho do drawer de detalhe da sessão — tokens de cor por status ficam
// no .module.scss; o estado é sempre derivado de `now`, nunca persistido.
const SessionDrawerHeader: React.FC<SessionDrawerHeaderProps> = ({
  status,
  eyebrow,
  title,
  titleId,
  startsAt,
  endsAt,
  now,
  timezone,
  location,
  projectsCount,
  evaluationsDone,
  evaluationsTotal,
  overdueCount = 0,
  notEvaluatedCount = 0,
  onClose,
}) => {
  const meta = TEMPORAL_STATE_META[status];
  const ChipIcon = meta.icon;
  const isScheduled = status === "future";
  const isFinished = status === "ended";
  const percent =
    evaluationsTotal > 0
      ? Math.round((evaluationsDone / evaluationsTotal) * 100)
      : 0;
  const isComplete = isFinished && evaluationsTotal > 0 && percent === 100;

  return (
    <header
      className={clsx(
        styles.header,
        styles[meta.className],
        isComplete && styles.complete,
      )}
    >
      <div className={styles.topRow}>
        {/* O botão vem primeiro no DOM: é ele que recebe o foco inicial do drawer. */}
        {onClose && (
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Fechar detalhes da sessão"
          >
            <TbX size={18} />
          </button>
        )}
        <span
          role="status"
          className={styles.chip}
          aria-label={`Status da sessão: ${meta.label.toLowerCase()}`}
        >
          {status === "active" ? (
            <span className={styles.dot} aria-hidden="true" />
          ) : (
            <ChipIcon size={12} aria-hidden="true" />
          )}
          {meta.label}
        </span>
      </div>

      {eyebrow && (
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowIcon} aria-hidden="true">
            <TbClipboardList size={12} />
          </span>
          {eyebrow}
        </div>
      )}

      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>

      <div className={styles.metaRow}>
        <span className={styles.metaChip}>
          <TbClock size={14} aria-hidden="true" />
          {formatSessionClock(startsAt, timezone)} -{" "}
          {formatSessionClock(endsAt, timezone)}
        </span>
        <span className={styles.metaChip}>
          <TbCalendar size={14} aria-hidden="true" />
          {formatSessionShortDate(startsAt, timezone, true)}
        </span>
        <span className={styles.metaChip}>
          <TbFolder size={14} aria-hidden="true" />
          {projectsCount} {projectsCount === 1 ? "projeto" : "projetos"}
        </span>
        {location && (
          <span className={styles.metaChip}>
            <TbMapPin size={14} aria-hidden="true" />
            {location}
          </span>
        )}
      </div>

      <p className={styles.timeLine}>
        <TbClock size={14} aria-hidden="true" />
        {buildSessionTimeLine(status, startsAt, endsAt, now, timezone)}
      </p>

      {evaluationsTotal === 0 ? (
        <p className={styles.emptyProgress}>Sem avaliações configuradas</p>
      ) : (
        <div className={styles.progress}>
          <div className={styles.progressLabels}>
            <span>
              {isScheduled
                ? "Nenhuma avaliação iniciada"
                : `${evaluationsDone}/${evaluationsTotal} avaliações concluídas`}
            </span>
            {!isScheduled && (
              <span className={styles.percent}>{percent}%</span>
            )}
          </div>
          <GenericProgressBar
            progress={isScheduled ? 0 : percent}
            height={6}
            color="var(--status-bar)"
            trackClassName={styles.track}
          />
          {overdueCount > 0 && (
            <p className={styles.warning}>
              <TbAlertTriangle size={14} aria-hidden="true" />
              {overdueCount} {overdueCount === 1 ? "avaliação atrasada" : "avaliações atrasadas"}
            </p>
          )}
          {isFinished && notEvaluatedCount > 0 && (
            <p className={styles.warning}>
              <TbAlertTriangle size={14} aria-hidden="true" />
              {notEvaluatedCount}{" "}
              {notEvaluatedCount === 1
                ? "avaliação não realizada"
                : "avaliações não realizadas"}
            </p>
          )}
        </div>
      )}
    </header>
  );
};

export default SessionDrawerHeader;
