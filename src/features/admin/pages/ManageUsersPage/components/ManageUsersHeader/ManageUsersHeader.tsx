import React from "react";
import styles from "./ManageUsersHeader.module.scss";
import { FaUsers, FaCircleCheck, FaClock, FaUsersGear } from "react-icons/fa6";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import InfoMessageBalloon from "@/shared/components/overlay/balloon/InfoMessageBalloon";
import { IconType } from "react-icons";

export interface ManageUsersHeaderProps {
  title?: string;
  subtitle?: string;
  icon?: IconType;
  totalUsers?: number;
  activeUsers?: number;
  pendingUsers?: number;
}
const ManageUsersHeader: React.FC<ManageUsersHeaderProps> = ({
  title = "Gerenciar Usuários",
  subtitle = "Gerencie e monitore todos os usuários da plataforma",
  icon: Icon = FaUsersGear,
  totalUsers = 0,
  activeUsers = 0,
  pendingUsers = 0,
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
            message={`${totalUsers} Total de Usuários`}
            icon={FaUsers}
            placement="bottom"
            variant="default"
            ariaLabel="Informações sobre total de usuários"
            toggleContent={
              <div className={styles.statCard}>
                <div className={styles.statIconContainer}>
                  <FaUsers className={styles.statIcon} />
                </div>
              </div>
            }
            className={styles.customToggleBalloon}
          >
            <span className={styles.statBadge}>{totalUsers}</span>
          </InfoMessageBalloon>
        ) : (
          <div className={styles.statCard}>
            <div className={styles.statIconContainer}>
              <FaUsers className={styles.statIcon} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{totalUsers}</span>
              <span className={styles.statLabel}>Total</span>
            </div>
          </div>
        )}

        {isMobileDown ? (
          <InfoMessageBalloon
            message={`${activeUsers} Usuários Ativos`}
            icon={FaCircleCheck}
            placement="bottom"
            variant="default"
            ariaLabel="Informações sobre usuários ativos"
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
            <span className={styles.statBadge}>{activeUsers}</span>
          </InfoMessageBalloon>
        ) : (
          <div className={styles.statCard}>
            <div className={`${styles.statIconContainer} ${styles.activeIcon}`}>
              <FaCircleCheck size={20} color="#10b981" />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{activeUsers}</span>
              <span className={styles.statLabel}>Ativos</span>
            </div>
          </div>
        )}

        {isMobileDown ? (
          <InfoMessageBalloon
            message={`${pendingUsers} Usuários Pendentes`}
            icon={FaClock}
            placement="bottom"
            variant="default"
            ariaLabel="Informações sobre usuários pendentes"
            toggleContent={
              <div className={styles.statCard}>
                <div
                  className={`${styles.statIconContainer} ${styles.pendingIcon}`}
                >
                  <FaClock size={18} color="#f59e0b" />
                </div>
              </div>
            }
            className={styles.customToggleBalloon}
          >
            <span className={styles.statBadge}>{pendingUsers}</span>
          </InfoMessageBalloon>
        ) : (
          <div className={styles.statCard}>
            <div
              className={`${styles.statIconContainer} ${styles.pendingIcon}`}
            >
              <FaClock size={18} color="#f59e0b" />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statValue}>{pendingUsers}</span>
              <span className={styles.statLabel}>Pendentes</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageUsersHeader;
