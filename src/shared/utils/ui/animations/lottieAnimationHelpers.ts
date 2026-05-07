import {
  LottieAnimationMeta,
  LottieComponentConfig,
  LoadingConfig,
} from "@/shared/types/ui/animation.types";
import LottieAnimationRegistry, {
  AnimationPresets,
} from "./lottieAnimationRegistry";
import { getLoadingConfig, getLottieConfig } from "./lottieAnimationObtaining";

export const AnimationHelpers = {
  // Configuração de loading para form submit
  formSubmitLoading(message?: string): LoadingConfig {
    return getLoadingConfig(AnimationPresets.formSubmit, { message });
  },

  // Configuração de loading para upload de arquivo
  fileUploadLoading(message?: string): LoadingConfig {
    return getLoadingConfig(AnimationPresets.fileUpload, { message });
  },

  // Configuração de loading genérico
  genericLoading(message?: string): LoadingConfig {
    return getLoadingConfig(AnimationPresets.loading, { message });
  },

  // Configuração de sucesso no envio de formulário
  formSubmitSuccess(): LottieComponentConfig {
    return getLottieConfig(LottieAnimationRegistry.success.formSubmitted);
  },

  // Configuração de animação customizada do registry
  custom(
    category: keyof typeof LottieAnimationRegistry,
    key: string,
  ): LottieComponentConfig | null {
    const categoryAnimations = LottieAnimationRegistry[category];

    // Type-safe access
    if (!(key in categoryAnimations)) {
      console.warn(`Animação não encontrada: ${category}.${key}`);
      return null;
    }

    const animation = categoryAnimations[
      key as keyof typeof categoryAnimations
    ] as LottieAnimationMeta;

    return getLottieConfig(animation);
  },
};

export default AnimationHelpers;
