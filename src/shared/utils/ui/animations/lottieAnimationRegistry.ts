import messageSendingAnimation from "@/assets/animations/message-sending-animation.json";
import messageSendSuccessfullyAnimation from "@/assets/animations/message-send-successfully-animation.json";
import {
  AnimationConfig,
  LazyLottieAnimationMeta,
  LottieAnimationMeta,
} from "@/shared/types/ui/animation.types";

// Animações de Loading
const loading = {
  /**
   * Envio de formulário/mensagem
   * Uso: Form submit, envio de email, etc.
   */
  formSubmit: {
    data: messageSendingAnimation,
    defaultWidth: 450,
    defaultHeight: 450,
    loop: true,
    description: "Animação de envio de formulário",
  } as LottieAnimationMeta,
};

// Animações de Sucesso
const success = {
  /**
   * Envio bem-sucedido
   * Uso: Confirmação de submit, ação concluída
   */
  formSubmitted: {
    data: messageSendSuccessfullyAnimation,
    defaultWidth: 280,
    defaultHeight: 280,
    loop: false,
    description: "Formulário enviado com sucesso",
  } as LottieAnimationMeta,
};

// Configurações completas para casos de uso comuns
export const AnimationPresets = {
  // Form Submit
  formSubmit: {
    ...loading.formSubmit,
    message: "Enviando formulário...",
    timeout: 30000,
  } as AnimationConfig,
};

// Animações pesadas (centenas de KB): carregadas só quando usadas — ver useLottieAnimationData.
export const LazyLottieAnimations = {
  /**
   * Check + confete (720×720, 60fps, 4s; confete a partir de ~1,2s)
   * Uso: FormPublishedToast
   */
  formPublished: {
    load: () => import("@/assets/animations/success-checkmark-confetti-animation.json"),
    defaultWidth: 80,
    defaultHeight: 80,
    loop: false,
    description: "Formulário publicado (check com confete)",
  } as LazyLottieAnimationMeta,

  /**
   * Troféu (500×500, 30fps, ~2,4s)
   * Uso: ResultsPublishedPopup (quem recebe) e ResultsPublishedToast (quem publicou)
   */
  resultsPublished: {
    load: () => import("@/assets/animations/trophy-animation.json"),
    defaultWidth: 132,
    defaultHeight: 132,
    loop: false,
    description: "Resultados publicados (troféu)",
  } as LazyLottieAnimationMeta,
} as const;

// Registry centralizado das animações Lottie carregadas junto com o app
export const LottieAnimationRegistry = {
  loading,
  success,
} as const;

export default LottieAnimationRegistry;
