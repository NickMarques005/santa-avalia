import React from "react";
import BaseToast from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./RequestErrorToast.module.scss";
import { LuX, LuTriangleAlert } from "react-icons/lu";
import { toast } from "react-hot-toast";

interface RequestErrorToastProps extends SharedToastProps {
  progress?: number;
}

const RequestErrorToast: React.FC<RequestErrorToastProps> = ({
  toastId,
  message,
  visible,
}) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor="#ef4444"
      borderColor="rgba(239, 68, 68, 0.18)"
    >
      <div className={styles.content}>
        <div className={styles.icon}>
          <LuTriangleAlert size={18} strokeWidth={2.5} />
        </div>

        <div className={styles.text}>
          <strong className={styles.title}>Erro</strong>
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

export default RequestErrorToast;
