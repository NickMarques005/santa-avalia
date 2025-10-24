import { EventChatType } from "@/shared/types/features/chat/chat.types";

export interface GroupChatHeaderProps {
  event: EventChatType;
  onBack: () => void;
  canGoBack: boolean;
}