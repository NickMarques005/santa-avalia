import BaseIcon from '@/shared/components/icon/BaseIcon';
import styles from './NoNotificationsFound.module.scss';

const NoNotificationsFound = () => {
  return (
    <div className={styles.noNotificationsContainer}>
      <div className={styles.iconBox}>
        <BaseIcon name="FaBellSlash" size={45} color="#FFFFFF" />
      </div>

      <p className={styles.noNotificationsText}>
        Nenhum aviso importante disponível no momento.
      </p>
    </div>
  );
};

export default NoNotificationsFound;
