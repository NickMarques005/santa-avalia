import type { MyEventItem } from "@/features/events/types/event.item.types";
import type { UserData } from "@/features/user/types/user.types";

export interface MobileMyEventListCardProps {
  event: MyEventItem;
  currentUser: UserData | null;
}
