import { AdminEventItem } from "@/features/events/types/event.item.types";

export interface AdminEventsSectionProps {
    events: AdminEventItem[];
    onViewAll?: () => void;
    onForceAction?: (eventId: string, action: "publish" | "close" | "archive") => void;
}