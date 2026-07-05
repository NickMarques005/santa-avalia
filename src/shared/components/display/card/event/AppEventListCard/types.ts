import { UserData } from "@/shared/types/user/user.types";
import { AppEventItem } from "@/shared/types/features/event/event.item.types";

export interface AppEventListCardProps {
  event: AppEventItem;
  currentUser: UserData | null;
  compact?: boolean;
}
