import { AcademicEventStructure, EventStatus } from "@/features/events/types/event.types";

export interface EventsLayoutProps {
    pendingEvents: (AcademicEventStructure & { status: EventStatus })[];
    completedEvents: AcademicEventStructure[];
}