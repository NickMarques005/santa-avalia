import { AcademicEventStructure } from "@/types/features/event/event";

export interface MySketchEventListProps {
  events: AcademicEventStructure[];
  onEdit?: (event: AcademicEventStructure) => void;
}
