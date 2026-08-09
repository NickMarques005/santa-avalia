import { CurrentEventItem } from "../../features/events/types/event.item.types";

export const mockCurrentEvents: CurrentEventItem[] = [
    {
        id: "evt-001",
        name: "Semana de Engenharia 2025",
        slug: "semana-engenharia-2025",
        status: "in_progress",
        periodLabel: "22 Mai – 26 Mai",
        locationLabel: "Bloco A – Auditório Principal",
        imageUrl: null,
        pendingEvaluations: 3,
    },
    {
        id: "evt-002",
        name: "Hackathon de Computação",
        slug: "hackathon-computacao-2025",
        status: "in_progress",
        periodLabel: "20 Mai – 21 Mai",
        locationLabel: "Lab de Informática – Sala 204",
        imageUrl: null,
        pendingEvaluations: 7,
    },
    {
        id: "evt-003",
        name: "Feira de Ciências UFMG",
        slug: "feira-ciencias-ufmg-2025",
        status: "in_progress",
        periodLabel: "18 Mai – 25 Mai",
        locationLabel: "Campus Central – Praça de Eventos",
        imageUrl: null,
        pendingEvaluations: 1,
    },
];