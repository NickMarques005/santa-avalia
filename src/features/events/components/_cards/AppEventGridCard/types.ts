import { AppEventItem } from "@/features/events/types/event.item.types";
import { UserData } from "@/features/user/types/user.types";

export interface AppEventGridCardProps {
  event: AppEventItem;
  currentUser: UserData | null;
}
