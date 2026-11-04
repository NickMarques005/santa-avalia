import React from "react";
import clsx from "clsx";
import styles from "./AdminManageHeader.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import type { AdminManageHeaderProps } from "./types";

// Cabeçalho das páginas de gerenciamento do admin: ícone em gradiente + título e os stats ao lado.
// No mobile cada stat vira só o ícone, com o número num balão (mesmo comportamento do cabeçalho de eventos).
const AdminManageHeader: React.FC<AdminManageHeaderProps> = ({
  title,
  subtitle,
  icon: Icon,
  accent = "purple",
  stats = [],
}) => {
  const { isMobileDown } = useResponsive();

  return (
    <div className={clsx(styles.pageHeader, styles[accent])}>
      <div className={styles.headerTitle}>
        <div className={styles.iconContainer}>
          <Icon size={24} color="#fff" />
        </div>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      {stats.length > 0 && (
        <div className={styles.headerStats}>
          {stats.map(({ key, icon: StatIcon, value, label, tone = "default" }) => {
            const iconBox = (
              <div className={clsx(styles.statIconContainer, styles[tone])}>
                <StatIcon className={styles.statIcon} />
              </div>
            );

            return isMobileDown ? (
              <InfoMessageBalloon
                key={key}
                message={`${value} ${label}`}
                icon={StatIcon}
                placement="bottom"
                variant="default"
                ariaLabel={`Informações: ${label}`}
                toggleContent={<div className={styles.statCard}>{iconBox}</div>}
                className={styles.customToggleBalloon}
              >
                <span className={styles.statBadge}>{value}</span>
              </InfoMessageBalloon>
            ) : (
              <div key={key} className={styles.statCard}>
                {iconBox}
                <div className={styles.statInfo}>
                  <span className={styles.statLabel}>{label}</span>
                  <span className={styles.statValue}>{value}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminManageHeader;
