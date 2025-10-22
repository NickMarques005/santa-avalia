import { ChatGroupMember } from "../types/features/chat/chat.types";

export const mockGroupMembers: Record<string, ChatGroupMember[]> = {
  "68867204dddbad4223d8fc01": [
    // Grupo Principal evento 1
    {
      id: "68867204dddbad4223d8fa01",
      name: "Ana",
      role: "administrador",
      username: "ana.001",
      online: false,
    },
    {
      id: "68867204dddbad4223d8fa02",
      name: "Carlos",
      role: "avaliador",
      username: "carlos.002",
      online: true,
    },
    {
      id: "68867051dddbad4223d8fb60",
      name: "Juliana Souza Rocha",
      role: "gerente",
      username: "juliana.rocha002",
      online: true,
    },
    {
      id: "68867204dddbad4223d8fa03",
      name: "Eduarda",
      role: "gerente",
      username: "eduarda.003",
      online: true,
    },
    {
      id: "68867204dddbad4223d8fa04",
      name: "Bruno",
      role: "avaliador",
      username: "bruno.004",
      online: true,
    },
    {
      id: "68867204dddbad4223d8fa05",
      name: "Tonynho",
      role: "avaliador",
      username: "tonynho.005",
      online: false,
    },
  ],
  "68867204dddbad4223d8fc02": [
    // Equipe Avaliação Técnica
    {
      id: "68867204dddbad4223d8fa02",
      name: "Carlos",
      role: "avaliador",
      username: "carlos.002",
      online: true,
    },
    {
      id: "68867051dddbad4223d8fb60",
      name: "Juliana Souza Rocha",
      role: "avaliador",
      username: "juliana.rocha002",
      online: true,
    },
    {
      id: "68867204dddbad4223d8fa04",
      name: "Bruno",
      role: "avaliador",
      username: "bruno.004",
      online: false,
    },
    {
      id: "68867204dddbad4223d8fa05",
      name: "Tonynho",
      role: "avaliador",
      username: "tonynho.005",
      online: true,
    },
  ],
  "68867204dddbad4223d8fc03": [
    // Sketch Evento 1 grupo
    {
      id: "68867204dddbad4223d8fa01",
      name: "Ana",
      role: "administrador",
      username: "ana.001",
      online: false,
    },
    {
      id: "68867051dddbad4223d8fb60",
      name: "Juliana Souza Rocha",
      role: "gerente",
      username: "juliana.rocha002",
      online: true,
    },
  ],
};
