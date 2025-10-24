import { AcademicEvent } from "@/shared/types/features/event/event.types";

export type CurrentEventContextValue = {
  eventSlug: string | null;
  currentEvent: AcademicEvent | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
};

export type CurrentEventProviderProps = {
  children: React.ReactNode;
}