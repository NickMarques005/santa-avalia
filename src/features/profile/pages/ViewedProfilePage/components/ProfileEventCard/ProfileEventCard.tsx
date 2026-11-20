import React from "react";
import clsx from "clsx";
import { LuCalendarDays, LuCalendar, LuUsers } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import { eventViewPath } from "@/features/main/constants/publicEventPaths";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";
import { formatScore, getProfileEventStatusDisplay, toPercent } from "@/features/profile/helpers/profile.helpers";
import { formatCount } from "@/shared/utils/string/pluralize";
import { describeEventCounts, describeEventRole } from "./profileEventCard.helpers";
import type { ProfileEventCardProps } from "./types";
import styles from "./ProfileEventCard.module.scss";

const ProfileEventCard: React.FC<ProfileEventCardProps> = ({ event, isOwner, className }) => {
  const status = getProfileEventStatusDisplay(event.status);
  const isLive = event.status === "in_progress";
  const isCancelled = event.status === "cancelled";
  const { evaluation } = event;

  const hasPending = Boolean(evaluation && evaluation.completed < evaluation.assigned);
  const canContinue = isLive && isOwner && hasPending;

  return (
    <article
      className={clsx(styles.card, isLive && styles.live, isCancelled && styles.cancelled, className)}
      aria-label={event.name}
    >
      <div className={styles.imageWrap}>
        {event.imageUrl ? (
          <img className={styles.image} src={event.imageUrl} alt="" loading="lazy" draggable={false} />
        ) : (
          <div className={styles.imagePlaceholder} aria-hidden>
            <LuCalendar size={28} />
          </div>
        )}
        <span className={clsx(styles.status, styles[`tone-${status.tone}`])}>
          <status.icon size={12} aria-hidden />
          {status.label}
        </span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title} title={event.name}>
          {event.name}
        </h3>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <LuCalendarDays size={14} aria-hidden />
            {formatPeriodLabel(event.startDate, event.endDate).main}
          </span>
          <span className={styles.metaItem}>
            <LuUsers size={14} aria-hidden />
            {describeEventCounts(event)}
          </span>
          <span className={styles.role}>{describeEventRole(event)}</span>
        </div>

        <div className={styles.footer}>
          {isLive && evaluation && (
            <div className={styles.progress}>
              <span className={styles.progressText}>
                {isOwner ? "Você avaliou" : "Avaliou"} {evaluation.completed} de{" "}
                {formatCount(evaluation.assigned, "avaliação", "avaliações")}
              </span>
              <GenericProgressBar
                progress={toPercent(evaluation.completed, evaluation.assigned)}
                height={6}
                color="#e03131"
              />
            </div>
          )}

          {!isLive && isOwner && evaluation?.averageScore != null && (
            <span className={styles.progressText}>Sua nota média: {formatScore(evaluation.averageScore)}</span>
          )}

          {canContinue ? (
            <ButtonLink to={CompleteDesktopPaths.WORKSPACE_MY_EVALUATIONS} size="sm" width="100%">
              Continuar avaliando
            </ButtonLink>
          ) : (
            <ButtonLink to={eventViewPath(event.slug)} variant="outline" scheme="neutral" size="sm" width="100%">
              Abrir evento
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProfileEventCard;
