import { EventMember } from "@/features/events/types/event.types";

export interface EventMemberPillsListProps {
  members: EventMember[];
  onViewProfile?: (userId: string) => void;
  className?: string;
  style?: React.CSSProperties;
  maxHeight?: string | number;
  emptyMessage?: string;
}