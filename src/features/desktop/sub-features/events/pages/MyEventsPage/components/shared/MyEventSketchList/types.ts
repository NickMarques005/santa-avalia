import { AcademicEventStructure } from "@shared/types/features/event/event";

export interface MySketchEventListProps {
  events: AcademicEventStructure[];
  onEdit?: (event: AcademicEventStructure) => void;
}
