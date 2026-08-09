import { EventMember } from "@/features/events/types/event.types";

export type EventMembersGridProps = {
  members?: EventMember[];
  loading?: boolean;
  virtualize?: boolean;
  columnWidth?: number;
  onViewMember?: (id?: string) => void;
  organizerIds: string[];
};