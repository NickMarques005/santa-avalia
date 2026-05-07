import { RecentChatRoomItem } from "../types/features/chat/recent-chat-room.types";

/**
 * Simula GET /chats/recent
 *
 * O backend já retorna esse DTO pronto — ordenado por lastMessageAt desc,
 * com unreadCount calculado para o usuário autenticado.
 * O frontend não precisa filtrar nem ordenar.
 */
export const recentChatsMock: RecentChatRoomItem[] = [
    {
        id: "68867204dddbad4223d8fc01",
        eventId: "68867204dddbad4223d8fb01",
        title: "Grupo Principal",
        lastMessage: "Juliana: as avaliações estão abertas agora",
        lastMessageAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 min atrás
        unreadCount: 3,
        isPrivate: false,
    },
    {
        id: "68867204dddbad4223d8fc02",
        eventId: "68867204dddbad4223d8fb01",
        title: "Equipe Avaliação Técnica",
        lastMessage: "Bruno: alguém revisou o formulário do projeto 4?",
        lastMessageAt: new Date(Date.now() - 42 * 60 * 1000).toISOString(), // 42 min atrás
        unreadCount: 1,
        isPrivate: true,
    },
    {
        id: "68867204dddbad4223d8fc03",
        eventId: "68867204dddbad4223d8fb02",
        title: "Feira de Ciências 2024",
        lastMessage: "Ana: bom dia a todos!",
        lastMessageAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2h atrás
        unreadCount: 0,
        isPrivate: false,
    },
    {
        id: "68867204dddbad4223d8fc04",
        eventId: "68867204dddbad4223d8fb03",
        title: "Olimpíada de Matemática",
        lastMessage: "Carlos: enviei o relatório no drive",
        lastMessageAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5h atrás
        unreadCount: 0,
        isPrivate: false,
    },
    {
        id: "68867204dddbad4223d8fc05",
        eventId: "68867204dddbad4223d8fb04",
        title: "Mostra Cultural",
        lastMessage: "Tonynho: quando sai o resultado?",
        lastMessageAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 dia atrás
        unreadCount: 0,
        isPrivate: false,
    },
];