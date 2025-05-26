
import { EventStatus, EventStructure } from "@/types/features/event/EventTypes";
import { UserData } from "@/types/user/UserTypes";

// Mock de Eventos
export const mockEvents: (EventStructure & { status: EventStatus })[] = [
    {
        id: "event-001",
        name: "Semana de Engenharia 2025",
        description: "Maior evento de tecnologia e inovação da faculdade.",
        startDate: "2025-08-23T11:00:00.000Z",
        endDate: "2025-08-23T13:00:00.000Z",
        location: "Auditório Central",
        image: "/images/events/semana-engenharia.jpg",
        members: [],
        disciplines: [],
        isPublished: true,
        status: "in_progress",
    },
    {
        id: "event-002",
        name: "Hackathon de Computação",
        description: "Competição de desenvolvimento de soluções.",
        startDate: "2025-05-30T18:00:00.000Z",
        endDate: "2025-05-30T21:00:00.000Z",
        location: "Lab 5",
        image: "/images/events/hackathon.jpg",
        members: [],
        disciplines: [],
        isPublished: true,
        status: "completed",
    },
    {
        id: "event-003",
        name: "Mostra de Projetos 2025",
        description: "Exposição dos melhores projetos do semestre.",
        startDate: "2025-04-10T16:00:00.000Z",
        endDate: "2025-04-10T18:00:00.000Z",
        location: "Pavilhão 3",
        image: "/images/events/mostra.jpg",
        members: [],
        disciplines: [],
        isPublished: true,
        status: "upcoming",
    },
];

// 👥 Mock de Avaliações
export const mockEvaluations = {
    pending: [
        {
            id: "eval-001",
            eventId: "event-001",
            projectName: "Sistema IoT de Monitoramento",
        },
        {
            id: "eval-002",
            eventId: "event-001",
            projectName: "App de Saúde Mental",
        },
        {
            id: "eval-003",
            eventId: "event-003",
            projectName: "Plataforma de Estudos",
        },
    ],
    completed: [
        {
            id: "eval-004",
            eventId: "event-002",
            projectName: "Controle Residencial com Arduino",
        },
        {
            id: "eval-005",
            eventId: "event-002",
            projectName: "Site Institucional",
        },
        {
            id: "eval-006",
            eventId: "event-002",
            projectName: "Dashboard de Dados IoT",
        },
        {
            id: "eval-007",
            eventId: "event-002",
            projectName: "Aplicativo de Feedback Acadêmico",
        },
        {
            id: "eval-008",
            eventId: "event-002",
            projectName: "Plataforma de Eventos",
        },
    ],
};

// Mock de Usuário
export const mockUser: UserData = {
    _id: "user-001",
    uid: "id-001",
    name: "João Silva",
    email: "joao.silva@unisanta.br",
    avatar: "/images/users/joao.jpg",
    role: "avaliador",
};
