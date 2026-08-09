
import { AdminEventItem } from "@/features/events/types/event.item.types";
import { AppUser } from "@/features/user/types/user.types";

export interface AdminOverviewWrapperSectionProps {
    users: AppUser[];
    events: AdminEventItem[];
    onViewAllUsers?: () => void;
    onViewAllEvents?: () => void;
    onForceEventAction?: (eventId: string, action: "publish" | "close" | "archive") => void;
}