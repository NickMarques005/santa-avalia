import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { UserData } from "@/shared/types/user/user.types";

export interface MyEventListCardProps {
    event: AcademicEvent;
    currentUser: UserData | null;
    itemHeight?: number;
    onClick: () => void;
}
