import type { EventPhaseSummary } from "@/features/events/helpers/eventMainTask.helpers";
import type { AsyncSectionState } from "../../types/asyncSection.types";

export interface PreparationChecklistSectionProps {
  eventId: string;
  phases: EventPhaseSummary[];
  loadState?: AsyncSectionState;
}
