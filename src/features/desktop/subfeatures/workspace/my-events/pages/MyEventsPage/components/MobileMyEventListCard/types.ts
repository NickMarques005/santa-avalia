import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { UserData } from "@/shared/types/user/user.types";

export interface MobileMyEventListCardProps {
    event: AcademicEvent;
    currentUser: UserData | null;
    onClick: () => void;
}
