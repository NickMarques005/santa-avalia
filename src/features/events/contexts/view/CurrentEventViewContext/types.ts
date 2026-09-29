import type { EventViewData } from "@/features/events/types/event.view.types";

export interface CurrentEventViewContextValue {
  eventId: string | null;
  eventView: EventViewData | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

export type CurrentEventViewProviderProps = {
  children: React.ReactNode;
};