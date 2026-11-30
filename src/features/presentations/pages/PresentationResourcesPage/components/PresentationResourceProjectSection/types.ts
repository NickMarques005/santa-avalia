import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export interface PresentationResourceProjectSectionProps {
  presentationId: string;
  projects: PresentationProject[];
  /** Disciplinas da apresentação (para vincular no painel e mostrar na visualização). */
  disciplines: EditDisciplineItem[];
  isLoading: boolean;
  // Editar dados do projeto: até encerrar.
  canEdit: boolean;
  // Criar/remover projetos e (des)vincular formulários: só no rascunho.
  canEditStructure: boolean;
  isDraft: boolean;
  // Âncora para o resumo de requisitos rolar até a seção.
  id?: string;
  className?: string;
}
