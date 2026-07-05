import type { EventViewData } from "@/shared/types/features/event/event.view.types";
import type { EventMember } from "@/shared/types/features/event/event.types";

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