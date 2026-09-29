import React from "react";
import clsx from "clsx";
import { LuChevronRight } from "react-icons/lu";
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
}) => {
  const resolved = resolveSessionDisplayFields(session, period);

  return (
    <button type="button" className={clsx(styles.row, className)} onClick={onClick}>
      <span className={styles.iconWrap} aria-hidden>
        <TbCalendarEvent />
      </span>

      <span className={styles.info}>
        <span className={styles.title}>{resolved.title || "Sessão sem nome"}</span>
        <span className={styles.time}>
          {formatSessionTimeLabel(session)}
          {resolved.location && ` · ${resolved.location}`}
        </span>
      </span>

      <LuChevronRight size={16} className={styles.chevron} aria-hidden />
    </button>
  );
};

export default SessionRowCard;
