// Mensagem de um erro capturado (o makeRequest já normaliza a do servidor), ou o texto padrão da ação.
export const getErrorMessage = (error: unknown, fallback: string): string =>
  error instanceof Error && error.message ? error.message : fallback;
