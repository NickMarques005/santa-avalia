import { AcademicEventStructure } from "@/shared/types/features/event/event.types";

export interface PendingEventsState {
  events: AcademicEventStructure[];
  loading: boolean;
}

export interface PendingEventsContextType {
  pendingEvents: AcademicEventStructure[];
  loading: boolean;
  addPendingEvent: (event: AcademicEventStructure) => void;
  updatePendingEvent: (event: AcademicEventStructure) => void;
  removePendingEvent: (eventId: string) => void;
  clearPendingEvents: () => void;
}

export type PendingEventsAction =
  | { type: "ADD_EVENT"; payload: AcademicEventStructure }
  | { type: "UPDATE_EVENT"; payload: AcademicEventStructure }
  | { type: "REMOVE_EVENT"; payload: string }
  | { type: "CLEAR_EVENTS" }
  | { type: "SET_MULTIPLE_EVENTS"; payload: AcademicEventStructure[] }
  | { type: "SET_LOADING"; payload: boolean };
