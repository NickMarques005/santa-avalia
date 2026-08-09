import { CurrentEventItem } from "@/features/events/types/event.item.types";

export interface CurrentEventSectionProps {
    events?: CurrentEventItem[] | null;
    onCreateEvent?: () => void;
}