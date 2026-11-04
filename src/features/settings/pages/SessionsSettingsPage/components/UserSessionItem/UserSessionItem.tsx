import { FC } from "react";
import clsx from "clsx";
import Button from "@/shared/components/controls/toggle/button/Button";
import CurrentSessionBadge from "../CurrentSessionBadge";
import UserSessionIcon from "../UserSessionIcon";
import styles from "./UserSessionItem.module.scss";
import { UserSessionItemProps } from "./types";

const UserSessionItem: FC<UserSessionItemProps> = ({ session, onDetails, onRevoke, disabled = false }) => {
  const { sessionId, isCurrent, title, deviceType, locationLabel, ipLabel, isActiveNow, statusLabel } = session;

  return (
    <div className={clsx(styles.row, disabled && styles.disabled)} onClick={() => onDetails(sessionId)}>
      <UserSessionIcon deviceType={deviceType} highlighted={isCurrent} />

      <div className={styles.info}>
        <div className={styles.titleLine}>
          <strong className={styles.title}>{title}</strong>
          {isCurrent && <CurrentSessionBadge />}
        </div>
        <p className={styles.meta}>
          <span>{locationLabel}</span>
          <span>{ipLabel}</span>
          <span>
            {isActiveNow && <span className={styles.dot} aria-hidden />}
            {statusLabel}
          </span>
        </p>
      </div>

      <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
        <Button variant="ghost" scheme="neutral" size="sm" onClick={() => onDetails(sessionId)}>
          Detalhes
        </Button>
        {!isCurrent && (
          <Button
            className={styles.revoke}
            variant="ghost"
            scheme="danger"
            size="sm"
            disabled={disabled}
            onClick={() => onRevoke(session)}
          >
            Encerrar
          </Button>
        )}
      </div>
    </div>
  );
};

export default UserSessionItem;
