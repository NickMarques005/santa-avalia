export interface ResponseValidationBannerProps {
  /** Lista de mensagens de erro a exibir */
  errors: string[];
  /** Leva à questão do erro clicado (pelo índice na lista) */
  onErrorClick?: (index: number) => void;
  className?: string;
}