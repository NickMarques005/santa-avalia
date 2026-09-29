import { EventCompactResources } from "@/features/events/types/event.compact.resources.types";
import type { AcademicEvent } from "@/features/events/types/event.types";

export type ResourcesSectionProps = {
  publicEvent: AcademicEvent;
  resources?: EventCompactResources | null;
};