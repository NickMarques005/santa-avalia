import React from "react";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import styles from "./ResourceToast.module.scss";
import AnimatedSparklingSeahorse from "../../animated/AnimatedSparklingSeahorse";
import { ResourceToastProps } from "./types";

const ResourceToast: React.FC<ResourceToastProps> = ({
  toastId,
  title,
  message,
  visible,
  variant = "info",
}) => {
  const borderColor =
    variant === "success"
      ? "#ff5a8c"
      : variant === "error"
        ? "#ff5a6b" 
        : "#77b9ff";

  const progressColor =
    variant === "success"
      ? "linear-gradient(90deg,#bb4e59,#77203b)"
      : variant === "error"
        ? "linear-gradient(90deg,#bd0013,#7b1f3a)"
        : "linear-gradient(90deg,#9ad0ff,#7b1f3a)";

  const defaultTitle =
    variant === "error"
      ? "Erro no recurso"
      : variant === "success"
        ? "Ação do recurso"
        : "Atualização de recurso";

  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor={progressColor}
      borderColor={borderColor}
    >
      <div className={styles.toastContent}>
        <div className={styles.bgDecor} aria-hidden />

        <div className={styles.illustration}>
          <AnimatedSparklingSeahorse size={70} />
        </div>

        <div className={styles.textContent}>
          <strong className={styles.title}>{title ?? defaultTitle}</strong>
          <p className={styles.message}>{message}</p>
        </div>

        <button
          type="button"
          className={styles.closeButton}
          onClick={() => {
            import("react-hot-toast").then(({ toast }) => toast.remove(toastId));
          }}
          aria-label="Fechar"
        >

        </button>
      </div>
    </BaseToast>
  );
};

export default ResourceToast;