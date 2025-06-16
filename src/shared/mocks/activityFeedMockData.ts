import { ActivityFeedItem } from "@shared/types/features/activity-feed/activityFeed";

export const mockActivityFeed: ActivityFeedItem[] = [
    {
        _id: "af-001",
        userId: "user-001",
        message: "Você iniciou avaliação do Projeto Sistema de Reservas.",
        entityType: "evaluation",
        entityId: "p1",
        createdAt: "2025-05-25T09:15:00.000Z",
    },
    {
        _id: "af-002",
        userId: "user-001",
        message: "Você concluiu avaliação do Projeto Sistema de Reservas.",
        entityType: "evaluation",
        entityId: "p1",
        createdAt: "2025-05-25T09:45:00.000Z",
    },
    {
        _id: "af-003",
        userId: "user-001",
        message: "Você acessou formulário do Projeto App de Saúde Mental.",
        entityType: "form",
        entityId: "f2",
        createdAt: "2025-05-25T10:30:00.000Z",
    },
    {
        _id: "af-004",
        userId: "user-001",
        message: "Você iniciou avaliação do Projeto Robô Autônomo.",
        entityType: "evaluation",
        entityId: "p3",
        createdAt: "2025-05-26T08:00:00.000Z",
    },
    {
        _id: "af-005",
        userId: "user-001",
        message: "Você concluiu avaliação do Projeto Robô Autônomo.",
        entityType: "evaluation",
        entityId: "p3",
        createdAt: "2025-05-26T08:45:00.000Z",
    },
];
