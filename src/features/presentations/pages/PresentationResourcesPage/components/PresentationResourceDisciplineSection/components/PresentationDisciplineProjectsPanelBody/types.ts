import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";
import type { PresentationProject } from "@/features/presentations/types/presentation.types";

export interface PresentationDisciplineProjectsPanelBodyProps {
  discipline: EditDisciplineItem;
  projects: PresentationProject[];
  isSaving: boolean;
  /** Grava o conjunto final de projetos; true = salvou. */
  onSave: (discipline: EditDisciplineItem, projectIds: string[]) => Promise<boolean>;
  onClose: () => void;
}
