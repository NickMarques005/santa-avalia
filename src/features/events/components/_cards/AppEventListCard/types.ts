import { UserData } from "@/features/user/types/user.types";
import { AppEventItem } from "@/features/events/types/event.item.types";

export interface AppEventListCardProps {
  event: AppEventItem;
  currentUser: UserData | null;
  compact?: boolean;
}
