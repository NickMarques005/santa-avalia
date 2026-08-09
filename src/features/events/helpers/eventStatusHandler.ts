import { EventStatus } from "@/features/events/types/event.structure.types";

export const isEventLiveStatus = (status: EventStatus) => {
    return status === "in_progress";
}