import React from "react";
import clsx from "clsx";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import styles from "./PhaseCompletedToast.module.scss";
import { LuLockKeyholeOpen, LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";
import images from "@/shared/utils/ui/images/images";

export interface PhaseCompletedToastProps {
  toastId: string;
  visible: boolean;
  phaseLabel: string;
  phaseNumber: number;
  totalPhases: number;
  nextPhaseLabel: string | null;
  nextPhaseBlurb: string | null;
  onViewNextPhase?: () => void;
}

const { phase_completed_badge_3d, phase_completed_header_banner_background } =
  images.toast_images.illustrations;

const PhaseCompletedToast: React.FC<PhaseCompletedToastProps> = ({
  toastId,
  visible,
  phaseLabel,
  phaseNumber,
  totalPhases,
  nextPhaseLabel,
  nextPhaseBlurb,
  onViewNextPhase,
}) => {
  const dismiss = () => toast.dismiss(toastId);
  const percent = Math.round((phaseNumber / totalPhases) * 100);

  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      containerClassName={styles.container}
      maxWidth={380}
      persistent
    >
      <div
        className={styles.banner}
        style={{ backgroundImage: `url(${phase_completed_header_banner_background})` }}
      >
        <button type="button" className={styles.close} onClick={dismiss} aria-label="Fechar">
          <LuX size={14} />
        </button>
      </div>

      <div className={styles.body}>
        <img className={styles.badge} src={phase_completed_badge_3d} alt="" />

        <div className={styles.head}>
          <span className={styles.eyebrow}>Fase concluída</span>
          <h3 className={styles.title}>{phaseLabel}</h3>
          <p className={styles.message}>
            {nextPhaseLabel
              ? "Todas as tarefas desta fase foram concluídas."
              : "Todas as fases do progresso do evento foram concluídas — parabéns pelo trabalho da equipe!"}
          </p>
        </div>

        {nextPhaseLabel && (
          <div className={styles.unlock}>
            <LuLockKeyholeOpen size={18} className={styles.unlockIcon} />
            <div className={styles.unlockText}>
              <span className={styles.unlockLabel}>Liberada agora</span>
              <span className={styles.unlockNext}>
                <span className={styles.unlockName}>{nextPhaseLabel}</span>
                {nextPhaseBlurb && ` — ${nextPhaseBlurb}`}
              </span>
            </div>
          </div>
        )}

        <div className={styles.footer}>
          <div className={styles.progress}>
            <div className={styles.segments} aria-hidden>
              {Array.from({ length: totalPhases }, (_, i) => (
                <span key={i} className={clsx(styles.segment, i < phaseNumber && styles.segmentDone)} />
              ))}
            </div>
            <span className={styles.progressLabel}>
              Fase {phaseNumber} de {totalPhases} · {percent}%
            </span>
          </div>

          {nextPhaseLabel && onViewNextPhase && (
            <button
              type="button"
              className={styles.ghostButton}
              onClick={() => {
                dismiss();
                onViewNextPhase();
              }}
            >
              Ver próxima fase
            </button>
          )}
        </div>
      </div>
    </BaseToast>
  );
};

export default PhaseCompletedToast;
