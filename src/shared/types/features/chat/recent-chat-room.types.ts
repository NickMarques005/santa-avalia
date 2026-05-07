/**
 * Projeção leve de um grupo de chat para exibição no dashboard.
 *
 * Retornada por GET /chats/recent — o backend monta esse DTO
 * a partir do EventChatGroup + última mensagem, sem expor
 * listas de permissões ou memberIds desnecessários.
 */
export interface RecentChatRoomItem {
    id: string;
    eventId: string;
    title: string;
    avatarUrl?: string;
    lastMessage: string;
    lastMessageAt: string; // ISO 8601
    unreadCount: number;
    isPrivate: boolean;
}