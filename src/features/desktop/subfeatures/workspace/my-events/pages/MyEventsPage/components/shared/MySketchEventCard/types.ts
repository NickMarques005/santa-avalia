import { AcademicEventStructure } from "@/shared/types/features/event/event.types";

export interface MySketchEventCardProps {
  event: AcademicEventStructure;
  onEdit?: (event: AcademicEventStructure) => void;
}
