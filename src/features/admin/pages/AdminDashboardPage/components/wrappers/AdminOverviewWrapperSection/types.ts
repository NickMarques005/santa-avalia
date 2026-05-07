
import { AdminEventItem } from "@/shared/types/features/event/event.item.types";
import { AppUser } from "@/shared/types/user/user.types";

export interface AdminOverviewWrapperSectionProps {
    users: AppUser[];
    events: AdminEventItem[];
    onViewAllUsers?: () => void;
    onViewAllEvents?: () => void;
    onForceEventAction?: (eventId: string, action: "publish" | "close" | "archive") => void;
}