export type RecentEvent = {
  id: string;
  name: string;
  slug?: string | null;
  imageUrl?: string | null;
  isLive?: boolean;
  updatedAt?: string;
};

export type RecentParticipatedEventCardAction =
  | "view"
  | "live"
  | "join"
  | "settings";

export interface RecentParticipatedEventCardProps {
  event: RecentEvent;
  onAction?: (action: RecentParticipatedEventCardAction, event: RecentEvent) => void;
  tabIndex?: number;
}