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

  /**
   * Carregamento genérico
   * Uso: Fetch de dados, carregamento de página
   */
  generic: {
    data: messageSendingAnimation, // TODO: substituir por loading genérico
    defaultWidth: 220,
    defaultHeight: 220,
    loop: true,
    description: "Carregamento genérico",
  } as LottieAnimationMeta,

  /**
   * Upload de arquivos
   * Uso: Upload de imagens, PDFs, etc.
   */
  fileUpload: {
    data: messageSendingAnimation, // TODO: adicionar animação específica
    defaultWidth: 340,
    defaultHeight: 340,
    loop: true,
    description: "Upload de arquivos",
  } as LottieAnimationMeta,

  /**
   * Processamento de dados
   * Uso: Cálculos, consolidação de notas, etc.
   */
  processing: {
    data: messageSendingAnimation, // TODO: adicionar animação específica
    defaultWidth: 440,
    defaultHeight: 440,
    loop: true,
    description: "Processamento de dados",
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

  /**
   * Sucesso genérico
   */
  generic: {
    data: messageSendSuccessfullyAnimation,
    defaultWidth: 220,
    defaultHeight: 220,
    loop: false,
    description: "Ação bem-sucedida",
  } as LottieAnimationMeta,
};

// Animações de Erro
const error = {
  /**
   * Erro genérico
   * Uso: Falha em operações, erros de validação
   */
  generic: {
    data: messageSendingAnimation, // TODO: adicionar animação de erro
    defaultWidth: 220,
    defaultHeight: 220,
    loop: false,
    description: "Erro na operação",
  } as LottieAnimationMeta,
};

// Animações de Alerta
const confirmation = {
  /**
   * Confirmação de ação destrutiva
   * Uso: Delete, clear form, etc.
   */
  destructive: {
    data: messageSendingAnimation, // TODO: adicionar animação específica
    defaultWidth: 200,
    defaultHeight: 200,
    loop: true,
    description: "Confirmação de ação destrutiva",
  } as LottieAnimationMeta,

  /**
   * Confirmação genérica
   */
  generic: {
    data: messageSendingAnimation, // TODO: adicionar animação específica
    defaultWidth: 200,
    defaultHeight: 200,
    loop: true,
    description: "Confirmação de ação",
  } as LottieAnimationMeta,
};

// Animação de estado vazio
const empty = {
  /**
   * Nenhum resultado encontrado
   */
  noResults: {
    data: messageSendingAnimation, // TODO: adicionar animação específica
    defaultWidth: 200,
    defaultHeight: 200,
    loop: false,
    description: "Nenhum resultado encontrado",
  } as LottieAnimationMeta,

  /**
   * Lista vazia
   */
  emptyList: {
    data: messageSendingAnimation, // TODO: adicionar animação específica
    defaultWidth: 180,
    defaultHeight: 180,
    loop: false,
    description: "Lista vazia",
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

  formSubmitSuccess: {
    ...success.formSubmitted,
    message: "Formulário enviado com sucesso!",
  } as AnimationConfig,

  // File Upload
  fileUpload: {
    ...loading.fileUpload,
    message: "Enviando arquivo...",
    timeout: 60000,
  } as AnimationConfig,

  // Processing
  dataProcessing: {
    ...loading.processing,
    message: "Processando dados...",
    timeout: 45000,
  } as AnimationConfig,

  // Generic Loading
  loading: {
    ...loading.generic,
    message: "Carregando...",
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

// Registry centralizado de todas as animações Lottie
export const LottieAnimationRegistry = {
  loading,
  success,
  error,
  confirmation,
  empty,
} as const;

export default LottieAnimationRegistry;

// Type helper para extrair keys do registry
export type AnimationCategory = keyof typeof LottieAnimationRegistry;
export type LoadingAnimationKey = keyof typeof loading;
export type SuccessAnimationKey = keyof typeof success;
export type ErrorAnimationKey = keyof typeof error;