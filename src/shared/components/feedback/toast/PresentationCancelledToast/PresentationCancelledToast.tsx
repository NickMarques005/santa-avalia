import React from "react";
import { toast } from "react-hot-toast";
import { LuRotateCcw, LuX } from "react-icons/lu";
import BaseToast from "@/shared/components/feedback/toast/BaseToast";
import styles from "./PresentationCancelledToast.module.scss";

export interface PresentationCancelledToastProps {
  toastId: string;
  visible: boolean;
  presentationName: string;
  actorName?: string | null;
  /** A pessoa estava respondendo uma avaliação (que deixou de existir). */
  wasEvaluating?: boolean;
}

// Fica até a pessoa fechar: as avaliações dela sumiram e ela precisa entender o porquê.
const PresentationCancelledToast: React.FC<PresentationCancelledToastProps> = ({
  toastId,
  visible,
  presentationName,
  actorName,
  wasEvaluating = false,
}) => (
  <BaseToast toastId={toastId} visible={visible} containerClassName={styles.container} maxWidth={400} persistent>
    <div className={styles.card}>
      <span className={styles.icon} aria-hidden="true">
        <LuRotateCcw size={20} />
      </span>

      <div className={styles.text}>
        <span className={styles.eyebrow}>Apresentação cancelada</span>
        <strong className={styles.title}>{presentationName}</strong>
        <span className={styles.meta}>
          {actorName ? `${actorName} cancelou a apresentação` : "A apresentação foi cancelada"} e as avaliações feitas
          até agora foram apagadas.{" "}
          {wasEvaluating ? "A avaliação que você estava respondendo não existe mais." : ""} Quando ela for iniciada de
          novo, as avaliações voltam a ficar disponíveis.
        </span>
      </div>

      <button type="button" className={styles.close} onClick={() => toast.dismiss(toastId)} aria-label="Fechar">
        <LuX size={14} />
      </button>
    </div>
  </BaseToast>
);

export default PresentationCancelledToast;
