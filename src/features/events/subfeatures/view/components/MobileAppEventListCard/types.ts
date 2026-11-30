import { UserData } from "@/shared/types/user/user.types";
import { AppEventItem } from "@/shared/types/event/event.item.types";

export interface MobileAppEventListCardProps {
  event: AppEventItem;
  currentUser: UserData | null;
}
