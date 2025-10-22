import { EventChatType } from "@/shared/types/features/chat/chat.types";

export interface EventsListViewProps {
  events: EventChatType[];
  loading?: boolean;
  onSelectEvent: (event: EventChatType) => void;
}