export type RecentEvent = {
  id: string;
  name: string;
  slug?: string;
  imageUrl?: string | null;
  updatedAt?: string;
};

export type RecentParticipatedEventCardAction =
  | "view"
  | "join"
  | "settings";

export interface RecentParticipatedEventCardProps {
  event: RecentEvent;
  onAction?: (action: RecentParticipatedEventCardAction, event: RecentEvent) => void;
  navigateToEvent?: (slug: string) => void;
  tabIndex?: number;
}