import type { EditDisciplineItem } from "@/features/events/types/edit/discipline/discipline.types";

export interface PresentationDisciplineEditPanelBodyProps {
  presentationId: string;
  discipline: EditDisciplineItem;
  onClose: () => void;
}
