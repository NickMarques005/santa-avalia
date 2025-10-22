import { RecentEvent } from "../RecentParticipatedEventCard/types";

export interface RecentParticipatedEventListProps {
    items: RecentEvent[];
    onCardAction?: (action: string, event: RecentEvent) => void;
    isLoading?: boolean;
    onNavigateToEvent?: (slug: string) => void;
}