import type { EventViewData } from "@/features/events/types/event.view.types";
import type { EventMember } from "@/features/events/types/event.types";

export interface CurrentEventViewContextValue {
  eventSlug: string | null;
  eventView: EventViewData | null;
  members: EventMember[];
  isLoading: boolean;
  isMembersLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export type CurrentEventViewProviderProps = {
  children: React.ReactNode;
};