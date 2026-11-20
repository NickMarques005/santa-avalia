import { toast } from "react-hot-toast";
import ResultsPublishedToast, {
  type ResultsPublishedToastProps,
} from "@/shared/components/feedback/toast/ResultsPublishedToast";
import { preloadLottieAnimation } from "@/shared/hooks/media/useLottieAnimationData";
import { LazyLottieAnimations } from "@/shared/utils/ui/animations/lottieAnimationRegistry";

export const resultsToastService = {
  // Antes de publicar (ex.: ao abrir a confirmação): o troféu já está pronto quando o toast aparecer.
  preloadPublished() {
    preloadLottieAnimation(LazyLottieAnimations.resultsPublished).catch(() => {});
  },

  // Auto-dismiss pela barra do BaseToast (5s, pausa no hover) — por isso duration: Infinity aqui.
  published(data: Omit<ResultsPublishedToastProps, "toastId" | "visible">) {
    resultsToastService.preloadPublished();
    toast.custom((t) => <ResultsPublishedToast toastId={t.id} visible={t.visible} {...data} />, {
      duration: Infinity,
    });
  },
};
