import React from "react";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import styles from "./PhaseCompletedToast.module.scss";
import { LuPartyPopper, LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";

export interface PhaseCompletedToastProps {
  toastId: string;
  visible: boolean;
  phaseLabel: string;
  nextPhaseLabel: string | null;
  nextPhaseBlurb: string | null;
}

// Toast de maior destaque — fechar uma fase inteira do progresso do evento
// (EventMainTask) é raro e significativo, então ganha layout/duração
// próprios em vez de reaproveitar ResourceToast.
const PhaseCompletedToast: React.FC<PhaseCompletedToastProps> = ({
  toastId,
  visible,
  phaseLabel,
  nextPhaseLabel,
  nextPhaseBlurb,
}) => (
  <BaseToast
    toastId={toastId}
    visible={visible}
    progressColor="linear-gradient(90deg, #e03030 0%, #2563eb 100%)"
    containerClassName={styles.gradientContainer}
    maxWidth={440}
    persistent
  >
    <div className={styles.content}>
      {/* TODO: trocar por animação Lottie de cadeado se rompendo */}
      <div className={styles.lockBadge}>
        <LuPartyPopper size={26} color="#fff" />
      </div>

      <div className={styles.text}>
        <strong className={styles.title}>Fase &ldquo;{phaseLabel}&rdquo; concluída!</strong>
        <p className={styles.message}>
          {nextPhaseLabel
            ? `Próxima fase liberada: ${nextPhaseLabel}${nextPhaseBlurb ? ` — ${nextPhaseBlurb}` : "."}`
            : "Todas as fases do progresso do evento foram concluídas — parabéns pelo trabalho da equipe!"}
        </p>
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

export default PhaseCompletedToast;
