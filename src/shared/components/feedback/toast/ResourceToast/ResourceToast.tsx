import React from "react";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import { SharedToastProps } from "@/shared/components/feedback/toast/BaseToast/types";
import styles from "./ResourceToast.module.scss";
import AnimatedSparklingSeahorse from "../../animated/AnimatedSparklingSeahorse";
import { LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";

type ResourceToastVariant = "success" | "error" | "info";

export interface ResourceToastProps extends SharedToastProps {
  title?: string;
  variant?: ResourceToastVariant;
}

const VARIANT_CONFIG: Record<
  ResourceToastVariant,
  { progressColor: string; borderColor: string }
> = {
  success: {
    progressColor: "#F05070",
    borderColor: "rgba(240, 64, 100, 0.18)",
  },
  error: {
    progressColor: "#ef4444",
    borderColor: "rgba(239, 68, 68, 0.18)",
  },
  info: {
    progressColor: "#F05070",
    borderColor: "rgba(240, 64, 100, 0.15)",
  },
};

const DEFAULT_TITLES: Record<ResourceToastVariant, string> = {
  success: "Ação concluída",
  error: "Algo deu errado",
  info: "Atualização",
};

const ResourceToast: React.FC<ResourceToastProps> = ({
  toastId,
  title,
  message,
  visible,
  variant = "info",
}) => {
  const config = VARIANT_CONFIG[variant];
  const resolvedTitle = title ?? DEFAULT_TITLES[variant];

  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor={config.progressColor}
      borderColor={config.borderColor}
    >
      <div className={styles.content}>
        <div className={styles.seahorse}>
          <AnimatedSparklingSeahorse size={52} />
        </div>

        <div className={styles.text}>
          <strong className={styles.title}>{resolvedTitle}</strong>
          <p className={styles.message}>{message}</p>
        </div>

        <button
          type="button"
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

export default ResourceToast;
