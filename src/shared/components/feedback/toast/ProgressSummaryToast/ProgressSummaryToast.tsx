import React from "react";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import milestone from "../MilestoneCompletedToast/MilestoneCompletedToast.module.scss";
import styles from "./ProgressSummaryToast.module.scss";
import { LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";
import images from "@/shared/utils/ui/images/images";

export interface ProgressSummaryToastProps {
  toastId: string;
  visible: boolean;
  eventName: string;
  /** Ex.: "3 marcos e a Fase 2". */
  summary: string;
  onViewEvent?: () => void;
}

const { milestone_completed_icon_3d } = images.toast_images.illustrations;

// Catch-up de quem esteve fora: mesmo visual do toast de marco, com resumo e atalho para o evento.
const ProgressSummaryToast: React.FC<ProgressSummaryToastProps> = ({
  toastId,
  visible,
  eventName,
  summary,
  onViewEvent,
}) => (
  <BaseToast toastId={toastId} visible={visible} containerClassName={milestone.container} maxWidth={380} persistent>
    <div className={milestone.card}>
      <img className={milestone.icon} src={milestone_completed_icon_3d} alt="" />

      <div className={milestone.content}>
        <div className={milestone.text}>
          <span className={milestone.eyebrow}>Enquanto você esteve fora</span>
          <strong className={milestone.title}>{eventName}</strong>
          <span className={milestone.meta}>Concluídos: {summary}</span>
        </div>

        {onViewEvent && (
          <button
            type="button"
            className={styles.ghostButton}
            onClick={() => {
              toast.dismiss(toastId);
              onViewEvent();
            }}
          >
            Ver evento
          </button>
        )}
      </div>

      <button
        type="button"
        className={milestone.close}
        onClick={() => toast.dismiss(toastId)}
        aria-label="Fechar"
      >
        <LuX size={14} />
      </button>
    </div>
  </BaseToast>
);

export default ProgressSummaryToast;
