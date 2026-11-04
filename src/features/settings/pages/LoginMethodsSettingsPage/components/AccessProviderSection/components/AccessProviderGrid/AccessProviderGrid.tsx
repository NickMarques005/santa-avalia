import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import styles from "./AccessProviderGrid.module.scss";
import { AccessProviderGridProps } from "./types";
import { PROVIDERS } from "../../../../constants/providerList";
import { FaCheck } from "react-icons/fa";
import clsx from "clsx";

const AccessProviderGrid: FC<AccessProviderGridProps> = ({
  linkedProviders,
  onLink,
  onUnlink,
  isProcessing,
  isProviderLoading,
}) => {
  return (
    <div className={styles.grid}>
      {PROVIDERS.map(({ id, label, icon }) => {
        const isLinked = linkedProviders.includes(id);
        const isOnlyProviderLinked = isLinked && linkedProviders.length === 1;

        return (
          <div
            key={id}
            className={clsx(styles.item, {
              [styles.disabled]: isOnlyProviderLinked,
            })}
          >
            <div className={styles.info}>
              <div
                className={clsx(
                  styles.statusWrapper,
                  isLinked ? styles.connected : styles.default,
                )}
              >
                {isLinked && <FaCheck size={12} />}
              </div>

              <span className={styles.icon}>{icon}</span>
              <div className={styles.divider} />
              <span className={styles.label}>{label}</span>
            </div>

            <div className={styles.actionRow}>
              <Button
                onClick={() => (isLinked ? onUnlink(id) : onLink(id))}
                disabled={
                  isProcessing || isProviderLoading(id) || isOnlyProviderLinked
                }
                loading={isProviderLoading(id)}
                width="140px"
              >
                {isLinked ? "Desconectar" : "Conectar"}
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AccessProviderGrid;
