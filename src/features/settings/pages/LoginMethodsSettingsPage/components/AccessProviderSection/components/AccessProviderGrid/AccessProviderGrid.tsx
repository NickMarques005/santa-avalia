import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import styles from "./AccessProviderGrid.module.scss";
import { AccessProviderGridProps } from "./types";
import { PROVIDERS } from "../../../../constants/providerList";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { FaCheck, FaBan } from "react-icons/fa";
import {
  isGoogleEmail,
  isMicrosoftEmail,
} from "@/shared/utils/email/verifyEmailProvider";
import clsx from "clsx";

const AccessProviderGrid: FC<AccessProviderGridProps> = ({
  linkedProviders,
  onLink,
  onUnlink,
  isProcessing,
  isProviderLoading,
}) => {
  const { user } = useUser();
  const email = user?.email ?? "";

  const allowedGoogle = isGoogleEmail(email);
  const allowedMicrosoft = isMicrosoftEmail(email);

  return (
    <div className={styles.grid}>
      {PROVIDERS.map(({ id, label, icon }) => {
        const isLinked = linkedProviders.includes(id);
        const isBlocked =
          (id === "google.com" && !allowedGoogle) ||
          (id === "microsoft.com" && !allowedMicrosoft);

        const isOnlyProviderLinked = isLinked && linkedProviders.length === 1;

        return (
          <div
            key={id}
            className={clsx(styles.item, {
              [styles.disabled]: isBlocked || isOnlyProviderLinked,
            })}
          >
            <div className={styles.info}>
              <div
                className={clsx(
                  styles.statusWrapper,
                  isBlocked
                    ? styles.blocked
                    : isLinked
                      ? styles.connected
                      : styles.default,
                )}
              >
                {isBlocked && <FaBan size={12} />}
                {!isBlocked && isLinked && <FaCheck size={12} />}
              </div>

              <span className={styles.icon}>{icon}</span>
              <div className={styles.divider} />
              <span className={styles.label}>{label}</span>
            </div>

            {/* Se o provedor está bloqueado */}
            {isBlocked ? (
              <div className={styles.blockedMessage}>
                <InfoMessage
                  variant="error"
                  description="Provedor não permitido com este e-mail"
                  compact
                  className={styles.customMessage}
                />
              </div>
            ) : (
              <div className={styles.actionRow}>
                {isOnlyProviderLinked && (
                  <span className={styles.cannotUnlinkMessage}>
                    Você não pode desvincular seu único provedor
                  </span>
                )}
                <Button
                  onClick={() => (isLinked ? onUnlink(id) : onLink(id))}
                  disabled={
                    isProcessing ||
                    isProviderLoading(id) ||
                    isOnlyProviderLinked
                  }
                  loading={isProviderLoading(id)}
                  width="140px"
                >
                  {isLinked ? "Desconectar" : "Conectar"}
                </Button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AccessProviderGrid;
