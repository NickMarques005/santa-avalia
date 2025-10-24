import { EventChatType } from "@/shared/types/features/chat/chat.types";

export interface ChatEventListProps {
  events: EventChatType[];
  onSelect: (event: EventChatType) => void;
}