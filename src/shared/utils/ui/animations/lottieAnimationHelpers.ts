import { LottieComponentConfig, LoadingConfig } from "@/shared/types/ui/animation.types";
import LottieAnimationRegistry, { AnimationPresets } from "./lottieAnimationRegistry";
import { getLoadingConfig, getLottieConfig } from "./lottieAnimationObtaining";

export const AnimationHelpers = {
  // Configuração de loading para form submit
  formSubmitLoading(message?: string): LoadingConfig {
    return getLoadingConfig(AnimationPresets.formSubmit, { message });
  },

  // Configuração de sucesso no envio de formulário
  formSubmitSuccess(): LottieComponentConfig {
    return getLottieConfig(LottieAnimationRegistry.success.formSubmitted);
  },
};

export default AnimationHelpers;
