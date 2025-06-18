import { AcademicEventStructure } from "@shared/types/features/event/event";

export interface MySketchEventCardProps {
  event: AcademicEventStructure;
  onEdit?: (event: AcademicEventStructure) => void;
}
