import type { EditDisciplineItem } from "@/features/events/subfeatures/edit/types/discipline/discipline.types";

export interface PresentationDisciplineEditPanelBodyProps {
  presentationId: string;
  discipline: EditDisciplineItem;
  onClose: () => void;
}
