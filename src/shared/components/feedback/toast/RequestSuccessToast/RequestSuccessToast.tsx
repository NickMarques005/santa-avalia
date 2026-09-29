import React from "react";
import BaseToast from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./RequestSuccessToast.module.scss";
import { LuX, LuCheck } from "react-icons/lu";
import { toast } from "react-hot-toast";

interface RequestSuccessToastProps extends SharedToastProps {
  progress?: number;
  title?: string;
}

const RequestSuccessToast: React.FC<RequestSuccessToastProps> = ({
  toastId,
  message,
  visible,
  title = "Sucesso",
}) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor="#22c55e"
      borderColor="rgba(34, 197, 94, 0.18)"
    >
      <div className={styles.content}>
        <div className={styles.icon}>
          <LuCheck size={18} strokeWidth={2.5} />
        </div>

        <div className={styles.text}>
          <strong className={styles.title}>{title}</strong>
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

export default RequestSuccessToast;
