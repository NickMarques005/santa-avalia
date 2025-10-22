import { ChatMessage } from "@/shared/types/features/chat/chat-message.types";

export interface ChatMessageGroupState {
  messages: ChatMessage[];
  loading: boolean;
  hasMore: boolean;
  error: string | null;
}

export interface ChatMessagesState {
  [conversationId: string]: ChatMessageGroupState;
}

export type ChatMessagesAction =
  | {
      type: "SET_SINGLE_CONVERSATION_MESSAGES";
      payload: { conversationId: string; messages: ChatMessage[] };
    }
  | {
      type: "SET_MULTIPLE_CONVERSATIONS_MESSAGES";
      payload: Record<string, ChatMessage[]>; // { [conversationId]: ChatMessage[] }
    }
  | {
      type: "APPEND_MESSAGES";
      payload: { conversationId: string; messages: ChatMessage[] };
    }
  | {
      type: "ADD_MESSAGE";
      payload: { conversationId: string; message: ChatMessage };
    }
  | {
      type: "SET_LOADING";
      payload: { conversationId: string; loading: boolean };
    }
  | {
      type: "SET_HAS_MORE";
      payload: { conversationId: string; hasMore: boolean };
    }
  | {
      type: "SET_ERROR";
      payload: { conversationId: string; error: string | null };
    };

export interface ChatMessageContextType {
  conversations: ChatMessagesState;
  setSingleConversationMessages: (conversationId: string, messages: ChatMessage[]) => void;
  appendMessages: (conversationId: string, messages: ChatMessage[]) => void;
  addMessage: (conversationId: string, message: ChatMessage) => void;
  setLoading: (conversationId: string, loading: boolean) => void;
  setHasMore: (conversationId: string, hasMore: boolean) => void;
  setError: (conversationId: string, error: string | null) => void;
  setMultipleConversationsMessages: (data: Record<string, ChatMessage[]>) => void;
}
