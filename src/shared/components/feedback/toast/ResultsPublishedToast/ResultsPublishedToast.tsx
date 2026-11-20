import React from "react";
import { toast } from "react-hot-toast";
import { LuX } from "react-icons/lu";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import LottieAnimation from "@/shared/components/media/lottie/LottieAnimation";
import useLottieAnimationData from "@/shared/hooks/media/useLottieAnimationData";
import { LazyLottieAnimations } from "@/shared/utils/ui/animations/lottieAnimationRegistry";
import styles from "./ResultsPublishedToast.module.scss";

export interface ResultsPublishedToastProps {
  toastId: string;
  visible: boolean;
  eventName: string;
}

const animation = LazyLottieAnimations.resultsPublished;

/**
 * Confirmação para quem publicou os resultados (os demais participantes recebem o popup). Troféu animado num
 * ladrilho quente; irmão do FormPublishedToast.
 */
const ResultsPublishedToast: React.FC<ResultsPublishedToastProps> = ({ toastId, visible, eventName }) => {
  const animationData = useLottieAnimationData(animation);

  return (
    <BaseToast toastId={toastId} visible={visible} containerClassName={styles.container} maxWidth={400}>
      <div className={styles.card}>
        <div className={styles.media} aria-hidden>
          {animationData && (
            <LottieAnimation animationData={animationData} width={84} height={84} loop={animation.loop} />
          )}
        </div>

        <div className={styles.text}>
          <span className={styles.eyebrow}>Resultados publicados</span>
          <strong className={styles.title}>{eventName || "Evento"}</strong>
          <span className={styles.meta}>Os participantes estão sendo avisados.</span>
        </div>

        <button type="button" className={styles.close} onClick={() => toast.dismiss(toastId)} aria-label="Fechar">
          <LuX size={14} />
        </button>
      </div>
    </BaseToast>
  );
};

export default ResultsPublishedToast;
