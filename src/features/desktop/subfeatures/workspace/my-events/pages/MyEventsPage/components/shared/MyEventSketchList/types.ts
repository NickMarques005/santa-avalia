import { AcademicEventStructure } from "@/features/events/types/event.types";

export interface MySketchEventListProps {
  events: AcademicEventStructure[];
  onEdit?: (event: AcademicEventStructure) => void;
}
