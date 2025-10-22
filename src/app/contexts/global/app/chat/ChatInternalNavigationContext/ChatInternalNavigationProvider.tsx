import { ReactNode, useState } from "react";
import { ChatInternalNavigationContext } from "./ChatInternalNavigationContext";
import { ChatInternalNavigationContextType, ChatView } from "./types";
import { useInternalNavigation } from "@/shared/hooks/internal-navigation/useInternalNavigation";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";
import { EventChatType } from "@/shared/types/features/chat/chat.types";

export const ChatInternalNavigationProvider = ({ children }: { children: ReactNode }) => {
  const {
    currentView,
    navigateTo,
    goBack,
    canGoBack,
    isNavigatingForward,
  } = useInternalNavigation<ChatView>("events");

  const [selectedEvent, setSelectedEvent] = useState<EventChatType | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<EventChatGroup | null>(null);

  const value: ChatInternalNavigationContextType = {
    currentView,
    navigateTo,
    goBack,
    canGoBack,
    isNavigatingForward,
    selectedEvent,
    setSelectedEvent,
    selectedGroup,
    setSelectedGroup,
  };

  return (
    <ChatInternalNavigationContext.Provider value={value}>
      {children}
    </ChatInternalNavigationContext.Provider>
  );
};