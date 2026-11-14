import { toast } from "react-hot-toast";
import ExternalCelebrationToast from "./ExternalCelebrationToast";

/** Toasts de conquista do avaliador externo (página pública, Toaster padrão). */
export const externalCelebrationToast = {
  submitted(data: { projectName: string; done?: number; total?: number }) {
    toast.custom(
      (t) => (
        <ExternalCelebrationToast
          toastId={t.id}
          visible={t.visible}
          kind="submitted"
          title="Avaliação enviada com sucesso!"
          description={`Obrigado por avaliar ${data.projectName}.`}
          done={data.done}
          total={data.total}
        />
      ),
      { duration: 5000 },
    );
  },

  allDone(data: { total: number }) {
    toast.custom(
      (t) => (
        <ExternalCelebrationToast
          toastId={t.id}
          visible={t.visible}
          kind="all_done"
          title="Parabéns, você concluiu todas as avaliações!"
          description={
            data.total === 1
              ? "A avaliação disponível para você foi enviada. Obrigado pela contribuição!"
              : `As ${data.total} avaliações disponíveis para você foram enviadas. Obrigado pela contribuição!`
          }
          done={data.total}
          total={data.total}
        />
      ),
      { duration: Infinity },
    );
  },
};
