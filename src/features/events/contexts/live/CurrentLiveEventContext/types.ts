import type { EventLiveData } from "@/features/events/types/event.live.types";

export type CurrentEventLiveContextValue = {
  eventId: string | null;
  event: EventLiveData | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
};

export type CurrentEventLiveProviderProps = {
  children: React.ReactNode;
};
