import { UseFieldArrayReturn } from "react-hook-form";
import { CreateEventFormValues } from "@/features/events/constants/createEventSchema";

export interface DateInputsRowProps {
  periodSlotsArray: UseFieldArrayReturn<
    CreateEventFormValues,
    "period.slots",
    "id"
  >;
}