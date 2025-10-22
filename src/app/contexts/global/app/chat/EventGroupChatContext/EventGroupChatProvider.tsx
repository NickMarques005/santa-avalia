import { useEffect, useReducer } from "react";
import { EventGroupChatContext } from "./EventGroupChatContext";
import { EventGroupChatAction, EventGroupChatState } from "./types";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";
import { mockEventGroupChats } from "@/shared/mocks/eventGroupChatMockData";

const initialState: EventGroupChatState = {
  groupChats: [],
  loading: false,
};

const reducer = (state: EventGroupChatState, action: EventGroupChatAction): EventGroupChatState => {
  switch (action.type) {
    case "ADD_GROUP_CHAT":
      return {
        ...state,
        groupChats: [action.payload, ...state.groupChats],
      };
    case "UPDATE_GROUP_CHAT":
      return {
        ...state,
        groupChats: state.groupChats.map(chat =>
          chat.id === action.payload.id ? action.payload : chat
        ),
      };
    case "REMOVE_GROUP_CHAT":
      return {
        ...state,
        groupChats: state.groupChats.filter(chat => chat.id !== action.payload),
      };
    case "CLEAR_GROUP_CHATS":
      return {
        ...state,
        groupChats: [],
      };
    case "SET_MULTIPLE_GROUP_CHATS":
      return {
        ...state,
        groupChats: action.payload,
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

export const EventGroupChatProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: "SET_MULTIPLE_GROUP_CHATS", payload: mockEventGroupChats });
  }, []);

  const addGroupChat = (groupChat: EventChatGroup) => {
    dispatch({ type: "ADD_GROUP_CHAT", payload: groupChat });
  };

  const updateGroupChat = (groupChat: EventChatGroup) => {
    dispatch({ type: "UPDATE_GROUP_CHAT", payload: groupChat });
  };

  const removeGroupChat = (id: string) => {
    dispatch({ type: "REMOVE_GROUP_CHAT", payload: id });
  };

  const clearGroupChats = () => {
    dispatch({ type: "CLEAR_GROUP_CHATS" });
  };

  return (
    <EventGroupChatContext.Provider
      value={{
        groupChats: state.groupChats,
        loading: state.loading,
        addGroupChat,
        updateGroupChat,
        removeGroupChat,
        clearGroupChats,
      }}
    >
      {children}
    </EventGroupChatContext.Provider>
  );
};