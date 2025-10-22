import { EventChatType } from "@/shared/types/features/chat/chat.types";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";

export interface GroupChatListViewProps {
  event: EventChatType;
  groups: EventChatGroup[];
  onSelectGroup: (group: EventChatGroup) => void;
  onBack: () => void;
  canGoBack: boolean;
  loading?: boolean;
}