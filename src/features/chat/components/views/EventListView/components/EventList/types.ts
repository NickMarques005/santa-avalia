import { EventChatType } from "@/shared/types/features/chat/chat.types";

export interface EventListProps {
  events: EventChatType[];
  onSelect: (event: EventChatType) => void;
}