import React from "react";
import type { CalendarSession } from "../../../../types";
import {
  STATUS_LABEL,
  formatSessionDay,
  formatSessionTimeRange,
} from "../../../../helpers/calendarFormat";
import SessionStatusIcon from "../../../SessionStatusIcon/SessionStatusIcon";
import styles from "./DaySessionList.module.scss";

interface DaySessionListProps {
  sessions: CalendarSession[];
  timezone: string;
  onOpen: (sessionId: string) => void;
  onFocusEnter?: () => void;
  onFocusLeave?: () => void;
  autoFocus?: boolean;
}

// Modo lista do popover ("+N mais"): todas as sessoes do dia, cada uma navega para a sessao.
const DaySessionList: React.FC<DaySessionListProps> = ({
  sessions,
  timezone,
  onOpen,
  onFocusEnter,
  onFocusLeave,
  autoFocus,
}) => (
  <div
    className={styles.list}
    role="dialog"
    aria-label="Sessões do dia"
    tabIndex={-1}
    ref={(node) => {
      if (autoFocus) node?.focus({ preventScroll: true });
    }}
    onFocus={onFocusEnter}
    onBlur={onFocusLeave}
  >
    {sessions.length > 0 && (
      <h3 className={styles.heading}>
        {formatSessionDay(sessions[0].startsAt, timezone)}
      </h3>
    )}
    <ul className={styles.items}>
      {sessions.map((session) => (
        <li key={session.id}>
          <button
            type="button"
            className={styles.item}
            onClick={() => onOpen(session.id)}
          >
            <SessionStatusIcon status={session.status} size={20} />
            <span className={styles.text}>
              <span className={styles.title}>{session.title}</span>
              <span className={styles.time}>
                {formatSessionTimeRange(
                  session.startsAt,
                  session.endsAt,
                  timezone,
                )}{" "}
                · {STATUS_LABEL[session.status]}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  </div>
);

export default DaySessionList;
