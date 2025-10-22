export interface DefaultLastMessageCardProps {
    userName: string;
    userImageUrl?: string;
    message: string;
    conversationName: string;
    conversationImageUrl?: string;
    messageTime: string;
    onClick?: () => void;
}