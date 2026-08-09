import { CurrentEventEditData } from "@/features/events/types/event.edit.types";

export type CurrentEventContextValue = {
  eventSlug: string | null;
  currentEvent: CurrentEventEditData | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
};

export type CurrentEventProviderProps = {
  children: React.ReactNode;
};
