import { AcademicEventStructure } from "@/features/events/types/event.types";

export interface MySketchEventCardProps {
  event: AcademicEventStructure;
  onEdit?: (event: AcademicEventStructure) => void;
}
