import { EventChatGroup } from "../types/features/chat/event-group-chat.types";

export const mockEventGroupChats: EventChatGroup[] = [
  {
    id: "68867204dddbad4223d8fc01",
    eventId: "68867204dddbad4223d8fb01",
    title: "Grupo Principal",
    description: "Todos os participantes estão aqui",
    allowedReaderIds: [
      "68867204dddbad4223d8fa03", // Eduarda
      "68867204dddbad4223d8fa04", // Bruno
      "68867204dddbad4223d8fa05", // Tonynho
      "68867051dddbad4223d8fb60", // Juliana
    ],
    allowedWriterIds: [
      "68867204dddbad4223d8fa03", // Eduarda
      "68867204dddbad4223d8fa04", // Bruno
      "68867204dddbad4223d8fa05", // Tonynho
      "68867051dddbad4223d8fb60", // Juliana
    ],
    allowedReaderRoles: ["avaliador", "gerente", "administrador"],
    allowedWriterRoles: ["avaliador", "gerente", "administrador"],
    memberIds: [
      "68867204dddbad4223d8fa01", // Ana
      "68867204dddbad4223d8fa02", // Carlos
      "68867204dddbad4223d8fa03", // Eduarda
      "68867204dddbad4223d8fa04", // Bruno
      "68867204dddbad4223d8fa05", // Tonynho
      "68867051dddbad4223d8fb60", // Juliana
    ],
    isPrivate: false,
    main: true,
    createdBy: "68867204dddbad4223d8fa01",
    createdAt: new Date().toISOString(),
  },
  {
    id: "68867204dddbad4223d8fc02",
    eventId: "68867204dddbad4223d8fb01",
    title: "Equipe Avaliação Técnica",
    description: "Discussão entre avaliadores",
    allowedReaderIds: [
      "68867204dddbad4223d8fa02", // Carlos
      "68867204dddbad4223d8fa04", // Bruno
      "68867204dddbad4223d8fa05", // Tonynho
      "68867051dddbad4223d8fb60", // Juliana
    ],
    allowedWriterIds: [
      "68867204dddbad4223d8fa02", // Carlos
      "68867204dddbad4223d8fa04", // Bruno
      "68867204dddbad4223d8fa05", // Tonynho
      "68867051dddbad4223d8fb60", // Juliana
    ],
    allowedReaderRoles: ["avaliador", "administrador"],
    allowedWriterRoles: ["avaliador"],
    memberIds: [
      "68867204dddbad4223d8fa02", // Carlos
      "68867204dddbad4223d8fa04", // Bruno
      "68867204dddbad4223d8fa05", // Tonynho
      "68867051dddbad4223d8fb60", // Juliana
    ],
    isPrivate: true,
    main: false,
    createdBy: "68867204dddbad4223d8fa03",
    createdAt: new Date().toISOString(),
  },
  {
    id: "68867204dddbad4223d8fc03",
    eventId: "68867204dddbad4223d8fb02",
    title: "Grupo Principal",
    description: "Participantes do Sketch Evento 1",
    allowedReaderIds: [
      "68867204dddbad4223d8fa01",
      "68867051dddbad4223d8fb60", // Juliana
    ],
    allowedWriterIds: [
      "68867204dddbad4223d8fa01",
      "68867051dddbad4223d8fb60", // Juliana
    ],
    allowedReaderRoles: ["administrador"],
    allowedWriterRoles: ["administrador"],
    memberIds: [
      "68867204dddbad4223d8fa01",
      "68867051dddbad4223d8fb60", // Juliana
    ],
    isPrivate: false,
    main: true,
    createdBy: "68867204dddbad4223d8fa01",
    createdAt: new Date().toISOString(),
  },
];
