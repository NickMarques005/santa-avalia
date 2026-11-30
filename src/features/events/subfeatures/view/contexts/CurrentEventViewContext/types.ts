import type { EventViewData } from "@/shared/types/event/event.view.types";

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