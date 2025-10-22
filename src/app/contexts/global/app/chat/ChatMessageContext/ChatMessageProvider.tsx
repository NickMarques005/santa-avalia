import React, { useReducer, useCallback } from "react";
import { ChatMessageContext } from "./ChatMessageContext";
import {
  ChatMessagesState,
  ChatMessagesAction,
} from "./types";
import { ChatMessage } from "@/shared/types/features/chat/chat-message.types";
import { mockChatMessages } from "@/shared/mocks/chatMessageMockData";

function sortMessagesByDate(messages: ChatMessage[]) {
  return [...messages].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

const initialState: ChatMessagesState = (() => {
  // Inicializa já agrupado e ordenado para testes rápidos
  const grouped = mockChatMessages.reduce((acc, msg) => {
    if (!acc[msg.conversationId]) acc[msg.conversationId] = [];
    acc[msg.conversationId].push(msg);
    return acc;
  }, {} as Record<string, ChatMessage[]>);

  const state: ChatMessagesState = {};
  for (const conversationId in grouped) {
    state[conversationId] = {
      messages: sortMessagesByDate(grouped[conversationId]),
      loading: false,
      hasMore: true,
      error: null,
    };
  }
  return state;
})();

const reducer = (
  state: ChatMessagesState,
  action: ChatMessagesAction
): ChatMessagesState => {
  switch (action.type) {
    case "SET_SINGLE_CONVERSATION_MESSAGES": {
      const { conversationId, messages } = action.payload;
      const group = state[conversationId] || {
        messages: [],
        loading: false,
        hasMore: true,
        error: null,
      };
      return {
        ...state,
        [conversationId]: {
          ...group,
          messages: sortMessagesByDate(messages),
        },
      };
    }

    case "SET_MULTIPLE_CONVERSATIONS_MESSAGES": {
      const newState = { ...state };
      for (const conversationId in action.payload) {
        const messages = action.payload[conversationId];
        const group = newState[conversationId] || {
          messages: [],
          loading: false,
          hasMore: true,
          error: null,
        };
        newState[conversationId] = {
          ...group,
          messages: sortMessagesByDate(messages),
        };
      }
      return newState;
    }

    case "APPEND_MESSAGES": {
      const { conversationId, messages } = action.payload;
      const group = state[conversationId] || {
        messages: [],
        loading: false,
        hasMore: true,
        error: null,
      };
      // Append no final (mais recente no final)
      return {
        ...state,
        [conversationId]: {
          ...group,
          messages: sortMessagesByDate([...group.messages, ...messages]),
        },
      };
    }

    case "ADD_MESSAGE": {
      const { conversationId, message } = action.payload;
      const group = state[conversationId] || {
        messages: [],
        loading: false,
        hasMore: true,
        error: null,
      };
      // Adiciona no final para manter ordem cronológica
      return {
        ...state,
        [conversationId]: {
          ...group,
          messages: sortMessagesByDate([...group.messages, message]),
        },
      };
    }

    case "SET_LOADING": {
      const { conversationId, loading } = action.payload;
      const group = state[conversationId] || {
        messages: [],
        hasMore: true,
        error: null,
      };
      return {
        ...state,
        [conversationId]: {
          ...group,
          loading,
        },
      };
    }

    case "SET_HAS_MORE": {
      const { conversationId, hasMore } = action.payload;
      const group = state[conversationId] || {
        messages: [],
        loading: false,
        error: null,
      };
      return {
        ...state,
        [conversationId]: {
          ...group,
          hasMore,
        },
      };
    }

    case "SET_ERROR": {
      const { conversationId, error } = action.payload;
      const group = state[conversationId] || {
        messages: [],
        loading: false,
        hasMore: true,
      };
      return {
        ...state,
        [conversationId]: {
          ...group,
          error,
        },
      };
    }

    default:
      return state;
  }
};

export const ChatMessageProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setSingleConversationMessages = useCallback((conversationId: string, messages: ChatMessage[]) => {
    dispatch({
      type: "SET_SINGLE_CONVERSATION_MESSAGES",
      payload: { conversationId, messages },
    });
  }, []);

  const setMultipleConversationsMessages = useCallback((data: Record<string, ChatMessage[]>) => {
    dispatch({
      type: "SET_MULTIPLE_CONVERSATIONS_MESSAGES",
      payload: data,
    });
  }, []);

  const appendMessages = useCallback((conversationId: string, messages: ChatMessage[]) => {
    dispatch({ type: "APPEND_MESSAGES", payload: { conversationId, messages } });
  }, []);

  const addMessage = useCallback((conversationId: string, message: ChatMessage) => {
    dispatch({ type: "ADD_MESSAGE", payload: { conversationId, message } });
  }, []);

  const setLoading = useCallback((conversationId: string, loading: boolean) => {
    dispatch({ type: "SET_LOADING", payload: { conversationId, loading } });
  }, []);

  const setHasMore = useCallback((conversationId: string, hasMore: boolean) => {
    dispatch({ type: "SET_HAS_MORE", payload: { conversationId, hasMore } });
  }, []);

  const setError = useCallback((conversationId: string, error: string | null) => {
    dispatch({ type: "SET_ERROR", payload: { conversationId, error } });
  }, []);

  return (
    <ChatMessageContext.Provider
      value={{
        conversations: state,
        setSingleConversationMessages,
        setMultipleConversationsMessages,
        appendMessages,
        addMessage,
        setLoading,
        setHasMore,
        setError,
      }}
    >
      {children}
    </ChatMessageContext.Provider>
  );
};
