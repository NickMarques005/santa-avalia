import { ReactNode } from "react";

export interface BaseToastProps {
    toastId: string;
    visible: boolean;
    onDismiss?: () => void;
    children: ReactNode;
    progressBarColor?: string;
    progressColor?: string;
    borderColor?: string;
    /** Classe extra aplicada no container (`.toastContainer`) — permite a um
     * toast específico (ex: ResourceToast) sobrescrever background/borda via
     * SCSS próprio, sem inflar BaseToast com props de estilo dedicadas. */
    containerClassName?: string;
    dismissOnClick?: boolean;
    /** Largura do toast. Padrão: "100%" (do container do react-hot-toast). Use "auto" pra encolher/crescer com o conteúdo. */
    width?: string;
    /** Largura máxima. Padrão: 420px. Sempre respeita a viewport em telas pequenas, mesmo customizado. */
    maxWidth?: string | number;
    /** Sem barra de progresso/auto-dismiss — o toast só sai por ação explícita
     * (ver useTaskToast). O caller deve passar `duration: Infinity` pro
     * `toast.custom` correspondente, já que o auto-dismiss real é do
     * react-hot-toast, não desta barra. */
    persistent?: boolean;
}

export interface SharedToastProps {
    toastId: string;
    title?: string;
    message: string;
    visible: boolean;
}