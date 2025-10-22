export interface DefaultConversationCardProps {
  conversationName: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount?: number;
  imageUrl?: string;
  onClick?: () => void;
}