import { toast } from "react-hot-toast";
import FormPublishedToast, {
  type FormPublishedToastProps,
} from "@/shared/components/feedback/toast/FormPublishedToast/FormPublishedToast";
import { preloadLottieAnimation } from "@/shared/hooks/media/useLottieAnimationData";
import { LazyLottieAnimations } from "@/shared/utils/ui/animations/lottieAnimationRegistry";

export const formToastService = {
  /** Chame antes da ação (ex.: ao abrir o painel de publicar) pra animação já estar pronta no toast. */
  preloadPublished() {
    preloadLottieAnimation(LazyLottieAnimations.formPublished).catch(() => {});
  },

  // Auto-dismiss pela barra do BaseToast (5s, pausa no hover) — por isso duration: Infinity aqui.
  published(data: Omit<FormPublishedToastProps, "toastId" | "visible">) {
    formToastService.preloadPublished();
    toast.custom((t) => <FormPublishedToast toastId={t.id} visible={t.visible} {...data} />, {
      duration: Infinity,
    });
  },
};
