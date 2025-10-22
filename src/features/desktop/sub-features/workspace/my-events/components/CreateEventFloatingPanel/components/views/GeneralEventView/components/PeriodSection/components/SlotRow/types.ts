import { EventPeriod } from "@/shared/types/features/period/period.types";
import { FieldArrayWithId } from "react-hook-form";

export interface SlotRowProps {
  index: number;
  field: FieldArrayWithId<EventPeriod, "slots", "id">
  remove: () => void;
}
