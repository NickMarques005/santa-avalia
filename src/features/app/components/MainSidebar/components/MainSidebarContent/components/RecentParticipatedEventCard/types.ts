export type RecentEvent = {
  id: string;
  name: string;
  slug?: string | null;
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
  tabIndex?: number;
}