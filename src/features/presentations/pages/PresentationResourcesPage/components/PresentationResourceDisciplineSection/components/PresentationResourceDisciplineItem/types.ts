import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export interface PresentationResourceDisciplineItemProps {
  discipline: EditDisciplineItem;
  canEdit: boolean;
  /** Quantos projetos da apresentação têm esta disciplina. */
  projectCount: number;
  onEdit: (discipline: EditDisciplineItem) => void;
  onRemove: (discipline: EditDisciplineItem) => void;
  onLinkProjects: (discipline: EditDisciplineItem) => void;
  onUnlinkAll: (discipline: EditDisciplineItem) => void;
}
