import { useReducer, useEffect } from "react";
import { PendingEventsContext } from "./PendingEventsContext";
import { PendingEventsAction, PendingEventsState } from "./types";
import { AcademicEventStructure } from "@/shared/types/features/event/event.types";
import mockPendingEvents from "@/shared/mocks/NextEventsMockData";

const initialState: PendingEventsState = {
  events: [],
  loading: false,
};

const reducer = (state: PendingEventsState, action: PendingEventsAction): PendingEventsState => {
  switch (action.type) {
    case "ADD_EVENT":
      return {
        ...state,
        events: [action.payload, ...state.events],
      };
    case "UPDATE_EVENT":
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.payload.id ? action.payload : event
        ),
      };
    case "REMOVE_EVENT":
      return {
        ...state,
        events: state.events.filter(event => event.id !== action.payload),
      };
    case "CLEAR_EVENTS":
      return {
        ...state,
        events: [],
      };
    case "SET_MULTIPLE_EVENTS":
      return {
        ...state,
        events: action.payload,
      };
    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };
    default:
      return state;
  }
};

export const PendingEventsProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "SET_MULTIPLE_EVENTS", payload: mockPendingEvents });
  }, []);

  const addPendingEvent = (event: AcademicEventStructure) => {
    dispatch({ type: "ADD_EVENT", payload: event });
  };

  const updatePendingEvent = (event: AcademicEventStructure) => {
    dispatch({ type: "UPDATE_EVENT", payload: event });
  };

  const removePendingEvent = (eventId: string) => {
    dispatch({ type: "REMOVE_EVENT", payload: eventId });
  };

  const clearPendingEvents = () => {
    dispatch({ type: "CLEAR_EVENTS" });
  };

  return (
    <PendingEventsContext.Provider
      value={{
        pendingEvents: state.events,
        loading: state.loading,
        addPendingEvent,
        updatePendingEvent,
        removePendingEvent,
        clearPendingEvents,
      }}
    >
      {children}
    </PendingEventsContext.Provider>
  );
};