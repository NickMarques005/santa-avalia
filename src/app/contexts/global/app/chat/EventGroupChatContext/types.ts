import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";

export interface EventGroupChatState {
  groupChats: EventChatGroup[];
  loading: boolean;
}

export interface EventGroupChatContextType {
  groupChats: EventChatGroup[];
  loading: boolean;
  addGroupChat: (groupChat: EventChatGroup) => void;
  updateGroupChat: (groupChat: EventChatGroup) => void;
  removeGroupChat: (id: string) => void;
  clearGroupChats: () => void;
}

export type EventGroupChatAction =
  | { type: "ADD_GROUP_CHAT"; payload: EventChatGroup }
  | { type: "UPDATE_GROUP_CHAT"; payload: EventChatGroup }
  | { type: "REMOVE_GROUP_CHAT"; payload: string }
  | { type: "CLEAR_GROUP_CHATS" }
  | { type: "SET_MULTIPLE_GROUP_CHATS"; payload: EventChatGroup[] }
  | { type: "SET_LOADING"; payload: boolean };
