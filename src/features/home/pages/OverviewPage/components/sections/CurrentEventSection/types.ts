import { CurrentEventItem } from "@/shared/types/features/event/event.item.types";

export interface CurrentEventSectionProps {
    events?: CurrentEventItem[] | null;
    onCreateEvent?: () => void;
}