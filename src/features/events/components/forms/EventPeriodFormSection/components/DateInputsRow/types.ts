import { UseFieldArrayReturn } from "react-hook-form";
import { EventPeriodFormFields } from "../../types";

export interface DateInputsRowProps {
  periodSlotsArray: UseFieldArrayReturn<
    EventPeriodFormFields,
    "period.slots",
    "id"
  >;
}