import { EventMember } from "@/shared/types/features/event/event.types";

export interface EventMemberPillsListProps {
  members: EventMember[];
  onViewProfile?: (userId: string) => void;
  className?: string;
  style?: React.CSSProperties;
  maxHeight?: string | number;
  emptyMessage?: string;
}