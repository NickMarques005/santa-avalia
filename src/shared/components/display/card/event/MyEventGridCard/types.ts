import type { MyEventItem } from "@/shared/types/features/event/event.item.types";
import type { UserData } from "@/shared/types/user/user.types";

export interface MyEventGridCardProps {
  event: MyEventItem;
  currentUser: UserData | null;
}
