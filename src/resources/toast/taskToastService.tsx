import ResourceToast from "@/shared/components/feedback/toast/ResourceToast";
import PhaseCompletedToast from "@/shared/components/feedback/toast/PhaseCompletedToast";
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
  mainTaskCompleted(label: string) {
    toast.custom(
      (t) => (
        <ResourceToast
          toastId={t.id}
          title="Marco concluído"
          message={`"${label}" foi concluído.`}
          visible={t.visible}
          variant="success"
          persistent
        />
      ),
      { toasterId: "feature", position: "bottom-right", duration: Infinity },
    );
  },

  // Checklist de "Setup do evento" (requisitos de publicação, vindos do backend) — família diferente
  // dos marcos acima (EventMainTask): aqui é o requisito de publicar que passou a ser atendido, então
  // o texto é outro e o toast some sozinho (não é um marco raro que peça leitura persistente).
  setupStepCompleted(label: string) {
    toast.custom(
      (t) => (
        <ResourceToast
          toastId={t.id}
          title="Etapa do setup concluída"
          message={`"${label}"`}
          visible={t.visible}
          variant="success"
        />
      ),
      { toasterId: "feature", position: "bottom-right", duration: 9000 },
    );
  },

  setupStepsCompleted(count: number) {
    toast.custom(
      (t) => (
        <ResourceToast
          toastId={t.id}
          title="Etapas do setup concluídas"
          message={`${count} requisitos do setup foram atendidos.`}
          visible={t.visible}
          variant="success"
        />
      ),
      { toasterId: "feature", position: "bottom-right", duration: 9000 },
    );
  },

  setupCompleted() {
    toast.custom(
      (t) => (
        <ResourceToast
          toastId={t.id}
          title="Setup do evento completo"
          message="Todos os requisitos foram atendidos — o evento está pronto para ser publicado."
          visible={t.visible}
          variant="success"
        />
      ),
      { toasterId: "feature", position: "bottom-right", duration: 12000 },
    );
  },

  phaseCompleted(data: { phaseLabel: string; nextPhaseLabel: string | null; nextPhaseBlurb: string | null }) {
    toast.custom(
      (t) => (
        <PhaseCompletedToast
          toastId={t.id}
          visible={t.visible}
          phaseLabel={data.phaseLabel}
          nextPhaseLabel={data.nextPhaseLabel}
          nextPhaseBlurb={data.nextPhaseBlurb}
        />
      ),
      { toasterId: "feature", position: "bottom-right", duration: Infinity },
    );
  },
};
