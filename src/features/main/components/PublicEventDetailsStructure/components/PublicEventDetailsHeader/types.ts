import { PublicEventDetails } from "@/shared/types/features/event/public-event.types";

export interface PublicEventDetailsHeaderProps {
    eventDetails: PublicEventDetails | null;
    isLoading?: boolean;
}