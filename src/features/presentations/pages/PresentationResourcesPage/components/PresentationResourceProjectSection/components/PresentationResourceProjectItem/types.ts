import type { PresentationProject } from "@/features/presentations/types/presentation.types";

export interface PresentationResourceProjectItemProps {
  project: PresentationProject;
  /** Em quantos projetos cada cópia de form está (id da cópia → total). */
  formUsage: Record<string, number>;
  canEdit: boolean;
  canEditStructure: boolean;
  canRemove: boolean;
  isUnlinking: boolean;
  isSyncing: boolean;
  onView: (project: PresentationProject) => void;
  onEdit: (project: PresentationProject) => void;
  onRemove: (project: PresentationProject) => void;
  onLinkForm: (project: PresentationProject) => void;
  onUnlinkForm: (project: PresentationProject, formId: string) => void;
  /** Atualiza a cópia desatualizada (vale para todos os projetos que a usam). */
  onSyncForm: (formId: string) => void;
  /** Abre "Quem avalia" de um formulário do projeto; ausente = sem permissão. */
  onEditFormEvaluators?: (project: PresentationProject, formId: string) => void;
}
