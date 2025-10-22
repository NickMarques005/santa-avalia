import { AcademicEventStructure } from "@/shared/types/features/event/event.types";

export interface MyEventsState {
  events: AcademicEventStructure[];
  loading: boolean;
}

export interface MyEventsContextType {
  myEvents: AcademicEventStructure[];
  loading: boolean;
  addEvent: (event: AcademicEventStructure) => void;
  updateEvent: (event: AcademicEventStructure) => void;
  removeEvent: (eventId: string) => void;
  clearEvents: () => void;
}

export type MyEventsAction =
  | { type: "ADD_EVENT"; payload: AcademicEventStructure }
  | { type: "UPDATE_EVENT"; payload: AcademicEventStructure }
  | { type: "REMOVE_EVENT"; payload: string }
  | { type: "CLEAR_EVENTS" }
  | { type: "SET_MULTIPLE_EVENTS"; payload: AcademicEventStructure[] }
  | { type: "SET_LOADING"; payload: boolean };