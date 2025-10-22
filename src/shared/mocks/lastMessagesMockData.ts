import { LastMessage } from "../types/features/chat/chat-message.types";

const msgTime1 = "2025-10-11T15:20:00.000Z";
const msgTime2 = "2025-10-11T14:30:00.000Z";
const msgTime3 = "2025-10-11T13:45:00.000Z";
const msgTime4 = "2025-10-11T12:15:00.000Z";
const msgTime5 = "2025-10-11T11:30:00.000Z";

export const mockLastMessages: LastMessage[] = [
  {
    id: "1",
    authorId: "u6",
    authorShot: {
      name: "Maria Silva",
      username: "maria.silva",
      role: "administrador",
      avatar: "/images/avatars/maria.png",
      online: true,
    },
    message: "Consegui confirmar com o fornecedor, tudo certo para amanhã!",
    conversationId: "3", // corresponde ao mockAllConversations id = "3" (Catering)
    conversationName: "Catering",
    messageTime: msgTime1,
  },
  {
    id: "2",
    authorId: "u1",
    authorShot: {
      name: "João Santos",
      username: "joao.santos",
      role: "gerente",
      avatar: "/images/avatars/joao.png",
      online: false,
    },
    message: "Pessoal, precisamos revisar o cronograma urgentemente",
    conversationId: "1", // Organização Geral
    conversationName: "Organização Geral",
    messageTime: msgTime2,
  },
  {
    id: "3",
    authorId: "u4",
    authorShot: {
      name: "Ana Costa",
      username: "ana.costa",
      role: "administrador",
      avatar: "/images/avatars/ana.png",
      online: true,
    },
    message: "As flores chegaram! Estão lindas 🌸",
    conversationId: "2", // Equipe de Decoração
    conversationName: "Equipe de Decoração",
    messageTime: msgTime3,
  },
  {
    id: "4",
    authorId: "u7",
    authorShot: {
      name: "Pedro Lima",
      username: "pedro.lima",
      role: "gerente",
      avatar: "/images/avatars/pedro.png",
      online: false,
    },
    message: "Checklist de equipamentos concluído",
    conversationId: "4", // Equipe Técnica
    conversationName: "Equipe Técnica",
    messageTime: msgTime4,
  },
  {
    id: "5",
    authorId: "u10",
    authorShot: {
      name: "Carla Mendes",
      username: "carla.mendes",
      role: "administrador",
      avatar: "/images/avatars/carla.png",
      online: false,
    },
    message: "Já separei todos os ângulos para as fotos oficiais",
    conversationId: "5", // Fotografia
    conversationName: "Fotografia",
    messageTime: msgTime5,
  },
];