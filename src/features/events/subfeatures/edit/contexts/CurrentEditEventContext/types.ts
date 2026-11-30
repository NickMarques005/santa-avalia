import { CurrentEventEditData } from "@/features/events/types/event.edit.types";

export type CurrentEditEventContextValue = {
  eventId: string | null;
  currentEvent: CurrentEventEditData | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
};

export type CurrentEditEventProviderProps = {
  children: React.ReactNode;
};
