import type { MyEventItem } from "@/shared/types/features/event/event.item.types";
import type { UserData } from "@/shared/types/user/user.types";

export interface MyEventListCardProps {
  event: MyEventItem;
  currentUser: UserData | null;
  itemHeight?: number;
}
