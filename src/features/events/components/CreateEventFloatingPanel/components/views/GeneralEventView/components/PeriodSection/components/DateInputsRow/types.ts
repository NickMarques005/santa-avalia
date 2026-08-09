import { UseFieldArrayReturn } from "react-hook-form";
import { CreateEventFormValues } from "@/shared/constants/validations/event/create/createEventSchema";

export interface DateInputsRowProps {
  periodSlotsArray: UseFieldArrayReturn<
    CreateEventFormValues,
    "period.slots",
    "id"
  >;
}