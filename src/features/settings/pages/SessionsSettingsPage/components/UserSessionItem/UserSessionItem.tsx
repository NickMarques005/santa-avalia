import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import { FaDesktop, FaMobileAlt } from "react-icons/fa";
import styles from "./UserSessionItem.module.scss";
import { UserSessionItemProps } from "./types";
import { formatFullDateTime } from "@/shared/utils/date/formatDate";

const UserSessionItem: FC<UserSessionItemProps> = ({ session, onDetails, isMobile }) => {
  const {
    sessionId,
    deviceType,
    deviceLocation,
    ipAddress,
    isCurrent,
    lastAccess,
    isRevoked,
  } = session;

  const location = deviceLocation || "Local não informado";

  return (
    <div className={styles.container}>
      <div className={styles.deviceIcon}>
        {deviceType === "desktop" ? (
          <FaDesktop size={28} />
        ) : (
          <FaMobileAlt size={28} />
        )}
      </div>

      <div className={styles.sessionInfo}>
        <strong className={styles.location}>
          {location} <span>{ipAddress}</span>
        </strong>

        <div className={styles.details}>
          <small>
            <span
              className={`${styles.statusDot} ${
                !isRevoked ? styles.active : styles.revoked
              }`}
            />
            {!isRevoked ? "Ativa" : "Revogada"}
            {isCurrent ? " • Sessão atual" : ""}
          </small>
          {lastAccess && (
            <small className={styles.lastSeen}>
              Último acesso: {formatFullDateTime(lastAccess)}
            </small>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <Button
          onClick={() => onDetails?.(sessionId)}
          width="100px"
          variant={"glass"}
          size={isMobile ? "sm" : "md"}
        >
          Detalhes
        </Button>
      </div>
    </div>
  );
};

export default UserSessionItem;
