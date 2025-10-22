export type ScrollToTopButtonVariant = 'default' | 'outline';

export interface ScrollToTopButtonProps {
  variant?: ScrollToTopButtonVariant;
  threshold?: number; // altura mínima de scroll para mostrar o botão
}