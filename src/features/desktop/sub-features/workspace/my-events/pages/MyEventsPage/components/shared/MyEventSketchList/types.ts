import { AcademicEventStructure } from "@/shared/types/features/event/event.types";

export interface MySketchEventListProps {
  events: AcademicEventStructure[];
  onEdit?: (event: AcademicEventStructure) => void;
}
