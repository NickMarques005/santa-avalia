import { EventChatType } from "@/shared/types/features/chat/chat.types";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";

export type ChatView = "events" | "groups" | "chat";

export interface ChatInternalNavigationContextType {
  currentView: ChatView;
  navigateTo: (view: ChatView) => void;
  goBack: () => void;
  canGoBack: boolean;
  isNavigatingForward: boolean;

  selectedEvent: EventChatType | null;
  setSelectedEvent: (event: EventChatType | null) => void;

  selectedGroup: EventChatGroup | null;
  setSelectedGroup: (group: EventChatGroup | null) => void;
}