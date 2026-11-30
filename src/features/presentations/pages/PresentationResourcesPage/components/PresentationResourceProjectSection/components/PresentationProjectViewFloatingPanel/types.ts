import type { PresentationProject } from "@/features/presentations/types/presentation.types";
import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export interface PresentationProjectViewFloatingPanelProps {
  /** Projeto aberto; null fecha o painel. */
  project: PresentationProject | null;
  disciplines: EditDisciplineItem[];
  canEdit: boolean;
  onEdit: (project: PresentationProject) => void;
  onClose: () => void;
}
