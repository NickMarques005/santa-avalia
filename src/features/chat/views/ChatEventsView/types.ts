import { EventChatType } from "@/shared/types/features/chat/chat.types";

export interface ChatEventsViewProps {
  events: EventChatType[];
  loading?: boolean;
  onSelectEvent: (event: EventChatType) => void;
}