import type { PublicEventDetails } from "@/features/events/types/event.public.types";

export interface PublicEventDetailsHeaderProps {
    eventDetails: PublicEventDetails | null;
    isLoading?: boolean;
}