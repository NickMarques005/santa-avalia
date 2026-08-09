import { PublicEventDetails } from "@/features/events/types/public-event.types";

export interface PublicEventDetailsHeaderProps {
    eventDetails: PublicEventDetails | null;
    isLoading?: boolean;
}