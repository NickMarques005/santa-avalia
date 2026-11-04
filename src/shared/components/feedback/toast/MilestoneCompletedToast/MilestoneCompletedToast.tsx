import React from "react";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import styles from "./MilestoneCompletedToast.module.scss";
import { LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";
import images from "@/shared/utils/ui/images/images";

export interface MilestoneCompletedToastProps {
  toastId: string;
  visible: boolean;
  /** Tarefa (marco) que acabou de ser concluída. */
  label: string;
  phaseLabel: string;
  completedTasks: number;
  totalTasks: number;
  /** Quanto essa tarefa somou ao progresso geral (em pontos percentuais). */
  progressDelta: number;
}

const { milestone_completed_icon_3d } = images.toast_images.illustrations;

const MilestoneCompletedToast: React.FC<MilestoneCompletedToastProps> = ({
  toastId,
  visible,
  label,
  phaseLabel,
  completedTasks,
  totalTasks,
  progressDelta,
}) => (
  <BaseToast
    toastId={toastId}
    visible={visible}
    containerClassName={styles.container}
    maxWidth={380}
    persistent
  >
    <div className={styles.card}>
      <img className={styles.icon} src={milestone_completed_icon_3d} alt="" />

      <div className={styles.content}>
        <div className={styles.text}>
          <span className={styles.eyebrow}>Marco concluído</span>
          <strong className={styles.title}>{label}</strong>
          <span className={styles.meta}>
            {phaseLabel} · {completedTasks} de {totalTasks} tarefas
          </span>
        </div>

        {progressDelta > 0 && <span className={styles.pill}>+{progressDelta}% no progresso</span>}
      </div>

      <button
        type="button"
        className={styles.close}
        onClick={() => toast.dismiss(toastId)}
        aria-label="Fechar"
      >
        <LuX size={14} />
      </button>
    </div>
  </BaseToast>
);

export default MilestoneCompletedToast;
