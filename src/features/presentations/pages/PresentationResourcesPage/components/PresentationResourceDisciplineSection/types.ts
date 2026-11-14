import type { Presentation, PresentationProject } from "@/features/presentations/types/presentation.types";

export interface PresentationResourceDisciplineSectionProps {
  presentation: Presentation;
  projects: PresentationProject[];
  canEdit: boolean;
  // Âncora para o resumo de requisitos rolar até a seção.
  id?: string;
  className?: string;
}
