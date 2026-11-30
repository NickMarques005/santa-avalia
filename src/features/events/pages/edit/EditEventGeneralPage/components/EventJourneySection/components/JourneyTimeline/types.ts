import type { EventTimelineStep } from "@/features/events/types/event-task.types";
import type { AcademicEvent } from "@/shared/types/event/event.types";

export interface JourneyTimelineProps {
  steps: EventTimelineStep[];
  event: AcademicEvent;
}
