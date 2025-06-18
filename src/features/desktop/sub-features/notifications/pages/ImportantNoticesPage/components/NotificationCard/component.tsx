import BaseIcon from '@/shared/components/icon/BaseIcon';
import { formatHourFromISOString } from '@/shared/utils/date/formatDate';
import { NotificationCardProps, NotificationType } from './types';
import styles from './NotificationCard.module.scss';
import { notificationTypeOptions } from './constants/NotificationOptions';

const NotificationCard = ({ notification, isLastItem }: NotificationCardProps) => {
  const { title, message, createdAt, properties, new: isNew } = notification;
  const type = properties.type as NotificationType;

  const iconName = notificationTypeOptions[type]?.icon || 'FaBell';
  const backgroundGradient =
    notificationTypeOptions[type]?.gradient || 'linear-gradient(135deg, #c03354, rgb(243, 70, 70))';

  return (
    <div className={`${styles.card} ${!isLastItem ? styles.customSpacing : ''}`}>
      <div className={styles.notificationTypeBox} style={{ background: backgroundGradient }}>
        <div className={`${styles.isNew} ${isNew ? styles.visible : ''}`} />
        <div className={styles.typeIconContainer}>
          <BaseIcon name={iconName} size={28} color="white" />
        </div>
      </div>

      <div className={styles.notificationInfoBox}>
        <div className={styles.header}>
          <div className={styles.iconContainer} />
          <div className={styles.headerText}>
            <span className={styles.title}>{title}</span>
            <span className={styles.date}>
              {createdAt ? formatHourFromISOString(createdAt) : ''}
            </span>
          </div>
        </div>

        <div className={styles.contentContainer}>
          <p className={styles.message}>{message}</p>
        </div>
      </div>
    </div>
  );
};

export default NotificationCard;
