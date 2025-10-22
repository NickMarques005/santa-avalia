import { useReducer, useEffect } from "react";
import { MyEventsContext } from "./MyEventsContext";
import { MyEventsAction, MyEventsState } from "./types";
import { AcademicEventStructure } from "@/shared/types/features/event/event.types";
import { mockMyEvents } from "@/shared/mocks/myEventsMockData";

const initialState: MyEventsState = {
  events: [],
  loading: false,
};

const reducer = (state: MyEventsState, action: MyEventsAction): MyEventsState => {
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

export const MyEventsProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Mock de dados ou chamada inicial
  useEffect(() => {
    dispatch({ type: "SET_MULTIPLE_EVENTS", payload: mockMyEvents });
  }, []);

  const addEvent = (event: AcademicEventStructure) => {
    dispatch({ type: "ADD_EVENT", payload: event });
  };

  const updateEvent = (event: AcademicEventStructure) => {
    dispatch({ type: "UPDATE_EVENT", payload: event });
  };

  const removeEvent = (eventId: string) => {
    dispatch({ type: "REMOVE_EVENT", payload: eventId });
  };

  const clearEvents = () => {
    dispatch({ type: "CLEAR_EVENTS" });
  };

  return (
    <MyEventsContext.Provider
      value={{
        myEvents: state.events,
        loading: state.loading,
        addEvent,
        updateEvent,
        removeEvent,
        clearEvents,
      }}
    >
      {children}
    </MyEventsContext.Provider>
  );
};