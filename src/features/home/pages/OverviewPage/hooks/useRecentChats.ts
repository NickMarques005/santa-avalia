import { recentChatsMock } from "@/shared/mocks/recentChatsMockData";
import { RecentChatRoomItem } from "@/shared/types/features/chat/recent-chat-room.types";
import { useState, useEffect } from "react";

interface UseRecentChatsReturn {
    chats: RecentChatRoomItem[];
    isLoading: boolean;
}

/**
 * Busca os grupos de chat mais recentes do usuário autenticado.
 * O backend já retorna ordenado por lastMessageAt desc e com
 * unreadCount calculado — sem transformação no frontend.
 *
 * Substituir mock por: GET /chats/recent
 */
export function useRecentChats(): UseRecentChatsReturn {
    const [chats, setChats] = useState<RecentChatRoomItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        Promise.resolve(recentChatsMock).then((data) => {
            setChats(data);
            setIsLoading(false);
        });
    }, []);

    return { chats, isLoading };
}