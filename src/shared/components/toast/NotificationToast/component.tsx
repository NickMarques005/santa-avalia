import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { BaseToast } from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./NotificationToast.module.scss";

const NotificationToast: React.FC<SharedToastProps> = ({ toastId, message, visible }) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressBarColor="linear-gradient(90deg, #a54246, #203980)"
    >
      <div className={styles.toastContent}>
        <div className={styles.iconContainer}>
          <BaseIcon name="FaBell" size={22} color="#fff" />
        </div>
        <div className={styles.textContent}>
          <strong>Notificação</strong>
          <p>{message}</p>
        </div>
      </div>
    </BaseToast>
  );
};

export default NotificationToast;
