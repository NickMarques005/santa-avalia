import PhaseCompletedToast, {
  type PhaseCompletedToastProps,
} from "@/shared/components/feedback/toast/PhaseCompletedToast/PhaseCompletedToast";
import MilestoneCompletedToast, {
  type MilestoneCompletedToastProps,
} from "@/shared/components/feedback/toast/MilestoneCompletedToast/MilestoneCompletedToast";
import ProgressSummaryToast, {
  type ProgressSummaryToastProps,
} from "@/shared/components/feedback/toast/ProgressSummaryToast/ProgressSummaryToast";
import { toast } from "react-hot-toast";

// Toasts de "conquista" do progresso automático do evento (EventMainTask) —
// disparados a partir do socket kind:"task" em EditEventSocketProvider, pra
// todo membro online no evento, inclusive quem disparou a ação (não há
// confirmação local redundante pra essas ações, e o marco é raro/
// significativo por evento, não CRUD de alta frequência).
//
// Roteados pro Toaster secundário (toasterId: "feature", canto inferior
// direito, ver App.tsx) em vez do Toaster padrão (bottom-center): tarefa e
// fase completadas costumam chegar quase juntas (a última tarefa de uma fase
// dispara os dois eventos em sequência), e no toast padrão isso virava dois
// balões centrais se sobrepondo/competindo por atenção sem dar tempo de ler
// nenhum. Aqui ficam persistentes (duration: Infinity, sem auto-dismiss) e
// empilham no canto — o usuário fecha cada um quando quiser.
export const taskToastService = {
  mainTaskCompleted(data: Omit<MilestoneCompletedToastProps, "toastId" | "visible">) {
    toast.custom(
      (t) => <MilestoneCompletedToast toastId={t.id} visible={t.visible} {...data} />,
      { toasterId: "feature", position: "bottom-right", duration: Infinity },
    );
  },

  // Catch-up de quem esteve fora: vários marcos/fases do mesmo evento viram um aviso só (o detalhe fica no sino).
  progressSummary(data: Omit<ProgressSummaryToastProps, "toastId" | "visible">) {
    toast.custom(
      (t) => <ProgressSummaryToast toastId={t.id} visible={t.visible} {...data} />,
      { toasterId: "feature", position: "bottom-right", duration: Infinity },
    );
  },

  phaseCompleted(data: Omit<PhaseCompletedToastProps, "toastId" | "visible">) {
    toast.custom(
      (t) => <PhaseCompletedToast toastId={t.id} visible={t.visible} {...data} />,
      { toasterId: "feature", position: "bottom-right", duration: Infinity },
    );
  },
};
