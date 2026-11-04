import React from "react";
import clsx from "clsx";
import { LuCheck, LuChevronRight } from "react-icons/lu";
import { TbCalendarEvent } from "react-icons/tb";
import { resolveSessionDisplayFields } from "../../../helpers/resolveSessionDisplayFields.helper";
import { formatSessionTimeLabel } from "../../../helpers/formatSessionTimeLabel.helper";
import styles from "./SessionRowCard.module.scss";
import { SessionRowCardProps } from "./types";

// Card de sessão pra seleção rápida
const SessionRowCard: React.FC<SessionRowCardProps> = ({
  session,
  period,
  onClick,
  className,
  // Sem default: só vira botão "alternável" (aria-pressed) quando quem usa
  // passa `selected` — o picker de AssignToSessionFloatingPanel não passa.
  selected,
  badges,
}) => {
  const resolved = resolveSessionDisplayFields(session, period);

  return (
    <button
      type="button"
      className={clsx(styles.row, selected && styles.selected, className)}
      onClick={onClick}
      aria-pressed={selected}
    >
      <span className={styles.iconWrap} aria-hidden>
        <TbCalendarEvent />
      </span>

      <span className={styles.info}>
        <span className={styles.title}>{resolved.title || "Sessão sem nome"}</span>
        <span className={styles.time}>
          {formatSessionTimeLabel(session)}
          {resolved.location && ` · ${resolved.location}`}
        </span>
        {badges && badges.length > 0 && (
          <span className={styles.badges}>
            {badges.map((badge) => (
              <span
                key={badge.label}
                className={clsx(styles.badge, styles[`badge-${badge.tone ?? "neutral"}`])}
              >
                {badge.label}
              </span>
            ))}
          </span>
        )}
      </span>

      {selected ? (
        <LuCheck size={18} className={styles.check} aria-hidden />
      ) : (
        <LuChevronRight size={16} className={styles.chevron} aria-hidden />
      )}
    </button>
  );
};

export default SessionRowCard;
