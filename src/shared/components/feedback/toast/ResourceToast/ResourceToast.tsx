import React from "react";
import clsx from "clsx";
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
  /** Sem auto-dismiss/barra de progresso — ver BaseToastProps.persistent. */
  persistent?: boolean;
}

// success/info usam o wrap novo (gradiente vermelho→azul, ver .module.scss);
// error fica de fora de propósito — mantém o vermelho puro/alarme, sem se
// diluir com o azul "calmo" do resto do sistema.
const VARIANT_CONFIG: Record<
  ResourceToastVariant,
  { progressColor: string; borderColor?: string; gradient?: boolean }
> = {
  success: {
    progressColor: "linear-gradient(90deg, #e03030 0%, #2563eb 100%)",
    gradient: true,
  },
  error: {
    progressColor: "#ef4444",
    borderColor: "rgba(239, 68, 68, 0.18)",
  },
  info: {
    progressColor: "linear-gradient(90deg, #e03030 0%, #2563eb 100%)",
    gradient: true,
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
  persistent = false,
}) => {
  const config = VARIANT_CONFIG[variant];
  const resolvedTitle = title ?? DEFAULT_TITLES[variant];

  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor={config.progressColor}
      borderColor={config.borderColor}
      containerClassName={config.gradient ? styles.gradientContainer : undefined}
      persistent={persistent}
    >
      <div className={styles.content}>
        <div className={clsx(styles.seahorse, config.gradient && styles.gradientGlow)}>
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
