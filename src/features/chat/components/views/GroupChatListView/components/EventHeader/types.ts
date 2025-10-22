import { EventChatType } from "@/shared/types/features/chat/chat.types";

export interface EventHeaderProps {
  event: EventChatType;
  onBack: () => void;
  canGoBack: boolean;
}