import { EventMember } from "@/shared/types/features/event/event.types";

export type EventMembersListProps = {
  members?: EventMember[];
  loading?: boolean;
  actions?: {
    onView?: (id: string, username?: string) => void;
    onAddToEvent?: (id: string) => void;
  };
  loadMore?: () => Promise<void> | void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  virtualize?: boolean;
  height?: number;
  itemHeight?: number;
  organizerIds: string[];
};