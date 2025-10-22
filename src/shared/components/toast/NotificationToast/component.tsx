import BaseIcon from "@/shared/components/icon/BaseIcon";
import BaseToast from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./NotificationToast.module.scss";
import { IoClose } from "react-icons/io5";

const NotificationToast: React.FC<SharedToastProps> = ({ toastId, message, visible }) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor="#b0b0b0"
      borderColor="#d6d6d6"
    >
      <div className={styles.toastContent}>
        <div className={styles.iconContainer}>
          <BaseIcon name="FaBell" size={22} color="#fff" />
        </div>
        <div className={styles.textContent}>
          <strong>Notificação</strong>
          <p>{message}</p>
        </div>
        <div className={styles.closeButton}>
          <IoClose size={22} color="#666" />
        </div>
      </div>
    </BaseToast>
  );
};

export default NotificationToast;
