import { EventPeriod, EventPeriodSlot } from "@/shared/types/features/period/period.types";
import { FieldArrayWithId } from "react-hook-form";

export interface SlotRowProps {
  index: number;
  field: FieldArrayWithId<EventPeriod, "slots", "fieldKey">;
  remove: () => void;
  onUpdate: (next: EventPeriodSlot) => void;
  isDragging?: boolean;
  isExpanded: boolean;
  onToggleExpanded: () => void;
}