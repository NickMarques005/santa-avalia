import type { PublicProjectItem } from "@/features/projects/types/project.public.types";

export interface PublicProjectCardProps {
  project: PublicProjectItem;
  /** Rota de destino do card. Quando fornecido, renderiza um Link. */
  to?: string;
  /** Exibe o nome do evento no card. Default: true. */
  showEventName?: boolean;
  /** Índice para stagger de animação. Default: 0 */
  index?: number;
  className?: string;
  /** Chamado em adição à navegação do Link, ou como único handler quando `to` é ausente. */
  onClick?: () => void;
}