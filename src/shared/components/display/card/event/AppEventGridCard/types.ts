import { AppEventItem } from "@/shared/types/features/event/event.item.types";
import { UserData } from "@/shared/types/user/user.types";

export interface AppEventGridCardProps {
  event: AppEventItem;
  currentUser: UserData | null;
}
