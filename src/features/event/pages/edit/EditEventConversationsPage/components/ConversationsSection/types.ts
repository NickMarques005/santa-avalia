import { EventConversationActionType } from "@/shared/constants/options/dropdown/event/eventConversationActionDropdown.options";
import { EventChatGroup } from "@/shared/types/features/chat/event-group-chat.types";

export type ConversationsSectionProps = { 
    conversations: EventChatGroup[]
    onAction: (action: EventConversationActionType) => void;
};