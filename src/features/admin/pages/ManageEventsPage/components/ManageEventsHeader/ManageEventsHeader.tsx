import React from "react";
import styles from "./ManageEventsHeader.module.scss";
import { FaCalendarDays, FaCircleCheck, FaBoxArchive } from "react-icons/fa6";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import { IconType } from "react-icons";

export interface ManageEventsHeaderProps {
  title?: string;
  subtitle?: string;
  icon?: IconType;
  totalEvents?: number;
  activeEvents?: number;
  archivedEvents?: number;
}

const ManageEventsHeader: React.FC<ManageEventsHeaderProps> = ({
  title = "Gerenciar Eventos",
  subtitle = "Gerencie e monitore todos os eventos da plataforma",
  icon: Icon = FaCalendarDays,
  totalEvents = 0,
  activeEvents = 0,
  archivedEvents = 0,
}) => {
  const { isMobileDown } = useResponsive();
  return (
    <div className={styles.pageHeader}>
      <div className={styles.headerTitle}>
        <div className={styles.iconContainer}>
          {Icon && <Icon size={24} color="#fff" />}
        </div>
        <div className={styles.titleGroup}>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
      </div>

      <div className={styles.headerStats}>
        {isMobileDown ? (
          <InfoMessageBalloon
            message={`${totalEvents} Total de Eventos`}
            icon={FaCalendarDays}
            placement="bottom"
            variant="default"
            ariaLabel="Informações sobre total de eventos"
            toggleContent={
              <div className={styles.statCard}>
                <div className={styles.statIconContainer}>
                  <FaCalendarDays className={styles.statIcon} />
                </div>
              </div>
            }
            className={styles.customToggleBalloon}
          >
            <span className={styles.statBadge}>{totalEvents}</span>
          </InfoMessageBalloon>
        ) : (
          <div className={styles.statCard}>
            <div className={styles.statIconContainer}>
              <FaCalendarDays className={styles.statIcon} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{totalEvents}</span>
              <span className={styles.statLabel}>Total</span>
            </div>
          </div>
        )}

        {isMobileDown ? (
          <InfoMessageBalloon
            message={`${activeEvents} Eventos Ativos`}
            icon={FaCircleCheck}
            placement="bottom"
            variant="default"
            ariaLabel="Informações sobre eventos ativos"
            toggleContent={
              <div className={styles.statCard}>
                <div
                  className={`${styles.statIconContainer} ${styles.activeIcon}`}
                >
                  <FaCircleCheck size={20} color="#10b981" />
                </div>
              </div>
            }
            className={styles.customToggleBalloon}
          >
            <span className={styles.statBadge}>{activeEvents}</span>
          </InfoMessageBalloon>
        ) : (
          <div className={styles.statCard}>
            <div className={`${styles.statIconContainer} ${styles.activeIcon}`}>
              <FaCircleCheck size={20} color="#10b981" />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{activeEvents}</span>
              <span className={styles.statLabel}>Ativos</span>
            </div>
          </div>
        )}

        {isMobileDown ? (
          <InfoMessageBalloon
            message={`${archivedEvents} Eventos Arquivados`}
            icon={FaBoxArchive}
            placement="bottom"
            variant="default"
            ariaLabel="Informações sobre eventos arquivados"
            toggleContent={
              <div className={styles.statCard}>
                <div
                  className={`${styles.statIconContainer} ${styles.archivedIcon}`}
                >
                  <FaBoxArchive size={18} color="#3b82f6" />
                </div>
              </div>
            }
            className={styles.customToggleBalloon}
          >
            <span className={styles.statBadge}>{archivedEvents}</span>
          </InfoMessageBalloon>
        ) : (
          <div className={styles.statCard}>
            <div
              className={`${styles.statIconContainer} ${styles.archivedIcon}`}
            >
              <FaBoxArchive size={18} color="#3b82f6" />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{archivedEvents}</span>
              <span className={styles.statLabel}>Arquivados</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageEventsHeader;
