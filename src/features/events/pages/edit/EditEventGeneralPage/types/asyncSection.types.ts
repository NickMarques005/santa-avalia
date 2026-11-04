// Estado de carregamento de uma seção alimentada por uma query — as seções só decidem o que
// mostrar (esqueleto / erro com "tentar de novo" / conteúdo); quem busca é a página.
export interface AsyncSectionState {
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}
