import type { AcademicEvent } from "@/shared/types/features/event/event.types";

export type LiveMessage = {
  id: string;
  fromUserId: string;
  text: string;
  createdAt: string;
};

export type CurrentEventLiveState = {
  isLive: boolean;
  participants: { id: string; name: string; avatar?: string }[];
  messages: LiveMessage[];
};

export type CurrentEventLiveContextValue = {
  eventSlug: string | null;
  event: AcademicEvent | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  liveState: CurrentEventLiveState;
};

export type CurrentEventLiveProviderProps = {
  children: React.ReactNode;
};