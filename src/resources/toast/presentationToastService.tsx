import { toast } from "react-hot-toast";
import PresentationCancelledToast, {
  type PresentationCancelledToastProps,
} from "@/shared/components/feedback/toast/PresentationCancelledToast/PresentationCancelledToast";

// Canto inferior direito (Toaster "feature") e persistente; o id fixo evita o mesmo aviso duas vezes
// quando mais de uma tela assina a room da apresentação.
export const presentationToastService = {
  cancelled(presentationId: string, data: Omit<PresentationCancelledToastProps, "toastId" | "visible">) {
    toast.custom((t) => <PresentationCancelledToast toastId={t.id} visible={t.visible} {...data} />, {
      id: `presentation-cancelled:${presentationId}`,
      toasterId: "feature",
      position: "bottom-right",
      duration: Infinity,
    });
  },
};
