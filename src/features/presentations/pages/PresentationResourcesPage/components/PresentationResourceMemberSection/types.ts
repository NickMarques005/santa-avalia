import type { Presentation } from "@/features/presentations/types/presentation.types";

export interface PresentationResourceMemberSectionProps {
  presentation: Presentation;
  // Adicionar membros: até encerrar.
  canEdit: boolean;
  // Remover só antes de iniciar (as avaliações do membro já existem depois disso).
  isDraft: boolean;
  // Âncora para o resumo de requisitos rolar até a seção.
  id?: string;
  className?: string;
}
