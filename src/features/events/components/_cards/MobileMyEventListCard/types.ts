import type { MyEventItem } from "@/shared/types/event/event.item.types";
import type { UserData } from "@/shared/types/user/user.types";

export interface MobileMyEventListCardProps {
  event: MyEventItem;
  currentUser: UserData | null;
}
