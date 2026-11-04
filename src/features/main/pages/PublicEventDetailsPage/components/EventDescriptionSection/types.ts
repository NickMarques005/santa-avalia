export interface EventDescriptionSectionProps {
  name: string;
  description: string | null;
  imageUrl: string | null;
  /** Ilustração exibida quando o evento não tem imagem. Sem ela, mostra um ícone. */
  fallbackIllustrationSrc?: string;
}