import { EventCompactResources } from "@/shared/types/features/event/event.compact.resources.types";
import type { AcademicEvent } from "@/shared/types/features/event/event.types";

export type ResourcesSectionProps = {
  publicEvent: AcademicEvent;
  resources?: EventCompactResources | null;
};