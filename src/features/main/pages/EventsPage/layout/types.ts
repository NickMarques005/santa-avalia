import { AcademicEventStructure, EventStatus } from "@/shared/types/features/event/event.types";

export interface EventsLayoutProps {
    pendingEvents: (AcademicEventStructure & { status: EventStatus })[];
    completedEvents: AcademicEventStructure[];
}