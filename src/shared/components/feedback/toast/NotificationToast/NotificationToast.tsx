import React from "react";
import BaseToast from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./NotificationToast.module.scss";
import { LuX, LuBell } from "react-icons/lu";
import { toast } from "react-hot-toast";

const NotificationToast: React.FC<SharedToastProps> = ({
  toastId,
  message,
  visible,
}) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor="#8b5cf6"
      borderColor="rgba(139, 92, 246, 0.15)"
    >
      <div className={styles.content}>
        <div className={styles.icon}>
          <LuBell size={17} strokeWidth={2} />
        </div>

        <div className={styles.text}>
          <strong className={styles.title}>Notificação</strong>
          <p className={styles.message}>{message}</p>
        </div>

        <button
          className={styles.close}
          onClick={(e) => {
            e.stopPropagation();
            toast.dismiss(toastId);
          }}
          aria-label="Fechar"
        >
          <LuX size={14} />
        </button>
      </div>
    </BaseToast>
  );
};

export default NotificationToast;
