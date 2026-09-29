import React from "react";
import BaseToast from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import styles from "./InfoToast.module.scss";
import { LuX } from "react-icons/lu";
import { toast } from "react-hot-toast";

export interface InfoToastProps extends SharedToastProps {
  /** Largura máxima do toast. Padrão: 420px (mesmo do BaseToast). */
  maxWidth?: string | number;
}

// Toast mais simples do sistema — só a mensagem, sem título/ícone/mascote.
// Para feedback rápido e neutro (ex: "Link copiado.") onde o overhead visual
// dos outros toasts (ResourceToast, RequestSuccessToast etc.) não se justifica.
// width "auto" de propósito (diferente dos outros toasts, que usam 100%): sem
// título/ícone, esse toast costuma ter pouco conteúdo — ficar sempre esticado
// até o max-width fica com uma cara estranha, largo demais pro texto.
const InfoToast: React.FC<InfoToastProps> = ({ toastId, message, visible, maxWidth }) => {
  return (
    <BaseToast
      toastId={toastId}
      visible={visible}
      progressColor="#6b7280"
      borderColor="rgba(107, 114, 128, 0.18)"
      width="auto"
      maxWidth={maxWidth}
    >
      <div className={styles.content}>
        <p className={styles.message}>{message}</p>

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

export default InfoToast;
