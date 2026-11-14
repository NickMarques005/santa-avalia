import React from "react";
import clsx from "clsx";
import { toast } from "react-hot-toast";
import { LuCircleCheckBig, LuTrophy, LuX } from "react-icons/lu";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import IconTile from "@/shared/components/primitives/icon/IconTile";
import styles from "./ExternalCelebrationToast.module.scss";

type CelebrationKind = "submitted" | "all_done";

export interface ExternalCelebrationToastProps {
  toastId: string;
  visible: boolean;
  kind: CelebrationKind;
  title: string;
  description: string;
  /** Avaliações enviadas / liberadas pelo convite (barra de progresso). */
  done?: number;
  total?: number;
}

const KIND = {
  submitted: { eyebrow: "Avaliação enviada", icon: LuCircleCheckBig, color: "#0a9f6e" },
  all_done: { eyebrow: "Tudo concluído", icon: LuTrophy, color: "#e8392a" },
} as const;

const ExternalCelebrationToast: React.FC<ExternalCelebrationToastProps> = ({ toastId, visible, kind, title, description, done, total }) => {
  const config = KIND[kind];
  const showProgress = typeof done === "number" && !!total;

  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      containerClassName={clsx(styles.container, kind === "all_done" && styles.containerAllDone)}
      progressColor={config.color}
      maxWidth={400}
      persistent={kind === "all_done"}
    >
      <div className={styles.card}>
        <IconTile icon={config.icon} size="md" color={config.color} />
        <div className={styles.text}>
          <span className={styles.eyebrow} style={{ color: config.color }}>
            {config.eyebrow}
          </span>
          <strong className={styles.title}>{title}</strong>
          <span className={styles.description}>{description}</span>
          {showProgress && (
            <span className={styles.progress}>
              <span className={styles.progressTrack}>
                <span className={styles.progressFill} style={{ width: `${Math.min(100, (done / total) * 100)}%`, background: config.color }} />
              </span>
              <span className={styles.progressLabel}>
                {done}/{total}
              </span>
            </span>
          )}
        </div>
        <button type="button" className={styles.close} onClick={() => toast.dismiss(toastId)} aria-label="Fechar">
          <LuX size={14} />
        </button>
      </div>
    </BaseToast>
  );
};

export default ExternalCelebrationToast;
