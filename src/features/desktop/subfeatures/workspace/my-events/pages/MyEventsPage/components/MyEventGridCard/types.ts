import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { UserData } from "@/shared/types/user/user.types";

export interface MyEventGridCardProps {
  event: AcademicEvent;
  currentUser: UserData | null;
  onClick: () => void;
}