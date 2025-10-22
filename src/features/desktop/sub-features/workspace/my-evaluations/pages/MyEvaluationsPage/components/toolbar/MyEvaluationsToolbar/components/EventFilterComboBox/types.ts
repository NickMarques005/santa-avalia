import { AcademicEventStructure } from "@/shared/types/features/event/event.types";

export interface EventFilterComboBoxProps {
  events: AcademicEventStructure[];
  selectedEventIds: string[];
  onChange: (selectedIds: string[]) => void;
  style?: React.CSSProperties;
}