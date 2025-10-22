// mocks/mockEventsApp.ts
import { AcademicEvent } from "@/shared/types/features/event/event.types";
import { EventStatus } from "@/shared/types/features/event/event.structure.types";

export const mockAvailableEvents: AcademicEvent[] = [
  {
    id: "evt-001",
    name: "Semana de Tecnologia e Inovação 2025",
    slug: "semana-tecnologia-inovacao-2025",
    shortDescription: "Evento anual de tecnologia e inovação",
    description: "Evento anual reunindo especialistas em tecnologia, startups e inovação para debates e networking.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-10-15",
      endDate: "2025-10-18",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-001",
          recurrence: "daily",
          startTime: "08:00",
          endTime: "18:00",
          interval: 1,
          meta: {
            title: "Sessão Diária",
            locationName: "Centro de Convenções"
          }
        }
      ]
    },
    location: {
      name: "Centro de Convenções",
      address: "Av. Principal, 1000 - Centro"
    },
    organizerIds: ["org-01", "org-02"],
    memberIds: ["usr-01", "usr-02", "usr-03", "usr-04", "usr-05"],
    projectIds: ["proj-01", "proj-02", "proj-03"],
    disciplineIds: ["disc-01"],
    conversationIds: ["conv-01"],
    members: [],
    settings: {
      visibility: "public"
    },
    createdAt: "2025-01-15T10:00:00Z",
    updatedAt: "2025-09-20T14:30:00Z"
  },
  {
    id: "evt-002",
    name: "Hackathon Regional 2025",
    slug: "hackathon-regional-2025",
    shortDescription: "Competição de 48 horas",
    description: "Competição de 48 horas para desenvolvimento de soluções inovadoras em tecnologia.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-11-05",
      endDate: "2025-11-07",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-002",
          recurrence: "single",
          date: "2025-11-05",
          startTime: "09:00",
          endTime: "17:00",
          meta: {
            title: "Dia de Abertura"
          }
        }
      ]
    },
    location: {
      name: "Campus Universitário",
      address: "Rua Acadêmica, 500"
    },
    organizerIds: ["org-03"],
    memberIds: ["usr-06", "usr-07", "usr-08"],
    projectIds: ["proj-04", "proj-05"],
    disciplineIds: ["disc-02", "disc-03"],
    conversationIds: ["conv-02"],
    members: [],
    settings: {
      visibility: "public"
    },
    createdAt: "2025-02-10T11:00:00Z",
    updatedAt: "2025-09-22T09:15:00Z"
  },
  {
    id: "evt-003",
    name: "Congresso de Educação Digital",
    slug: "congresso-educacao-digital",
    shortDescription: "Metodologias ativas e tecnologias educacionais",
    description: "Discussões sobre metodologias ativas e tecnologias educacionais do futuro.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-10-25",
      endDate: "2025-10-27",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-003",
          recurrence: "daily",
          startTime: "08:30",
          endTime: "17:00",
          interval: 1,
          meta: {
            title: "Sessões do Congresso"
          }
        }
      ]
    },
    location: {
      name: "Auditório Principal",
      address: "Av. Educação, 200"
    },
    organizerIds: ["org-04", "org-05"],
    memberIds: ["usr-09", "usr-10", "usr-11", "usr-12"],
    projectIds: ["proj-06", "proj-07", "proj-08", "proj-09"],
    disciplineIds: ["disc-04"],
    conversationIds: ["conv-03"],
    members: [],
    settings: {
      visibility: "public"
    },
    createdAt: "2025-03-05T14:00:00Z",
    updatedAt: "2025-09-21T16:45:00Z"
  },
  {
    id: "evt-004",
    name: "Workshop de Design Thinking",
    slug: "workshop-design-thinking",
    shortDescription: "Metodologias de Design Thinking aplicadas",
    description: "Aprenda metodologias de Design Thinking aplicadas a projetos reais.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-10-12",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-004",
          recurrence: "single",
          date: "2025-10-12",
          startTime: "14:00",
          endTime: "18:00",
          meta: {
            title: "Workshop Intensivo"
          }
        }
      ]
    },
    location: {
      name: "Sala de Inovação",
      address: "Rua Criativa, 75"
    },
    organizerIds: ["org-06"],
    memberIds: ["usr-13", "usr-14"],
    projectIds: ["proj-10"],
    disciplineIds: ["disc-05"],
    conversationIds: [],
    members: [],
    settings: {
      visibility: "public"
    },
    createdAt: "2025-04-12T10:30:00Z",
    updatedAt: "2025-09-19T11:20:00Z"
  },
  {
    id: "evt-005",
    name: "Feira de Ciências e Robótica",
    slug: "feira-ciencias-robotica",
    shortDescription: "Exposição de projetos científicos",
    description: "Exposição de projetos científicos e competição de robótica para estudantes.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-11-20",
      endDate: "2025-11-22",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-005",
          recurrence: "daily",
          startTime: "09:00",
          endTime: "17:00",
          interval: 1,
          meta: {
            title: "Feira Diária"
          }
        }
      ]
    },
    location: {
      name: "Ginásio Municipal",
      address: "Praça da Ciência, s/n"
    },
    organizerIds: ["org-07"],
    memberIds: ["usr-15", "usr-16", "usr-17", "usr-18", "usr-19", "usr-20"],
    projectIds: ["proj-11", "proj-12", "proj-13"],
    disciplineIds: ["disc-06", "disc-07"],
    conversationIds: ["conv-04"],
    members: [],
    settings: {
      visibility: "public"
    },
    createdAt: "2025-05-20T09:00:00Z",
    updatedAt: "2025-09-23T10:00:00Z"
  },
  {
    id: "evt-006",
    name: "Simpósio de Inteligência Artificial",
    slug: "simposio-inteligencia-artificial",
    shortDescription: "O futuro da IA e aplicações práticas",
    description: "Palestras e painéis sobre o futuro da IA e suas aplicações práticas.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-12-01",
      endDate: "2025-12-03",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-006",
          recurrence: "daily",
          startTime: "08:00",
          endTime: "19:00",
          interval: 1,
          meta: {
            title: "Simpósio"
          }
        }
      ]
    },
    location: {
      name: "Hotel e Centro de Eventos",
      address: "Av. Tecnológica, 3000"
    },
    organizerIds: ["org-08", "org-09"],
    memberIds: ["usr-21", "usr-22", "usr-23"],
    projectIds: ["proj-14", "proj-15", "proj-16", "proj-17"],
    disciplineIds: ["disc-08"],
    conversationIds: ["conv-05"],
    members: [],
    settings: {
      visibility: "public"
    },
    createdAt: "2025-06-15T13:00:00Z",
    updatedAt: "2025-09-24T15:30:00Z"
  },
  {
    id: "evt-007",
    name: "Meetup de Desenvolvedores",
    slug: "meetup-desenvolvedores",
    shortDescription: "Encontro mensal de desenvolvedores",
    description: "Encontro mensal para troca de experiências entre desenvolvedores locais.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-10-08",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-007",
          recurrence: "single",
          date: "2025-10-08",
          startTime: "19:00",
          endTime: "22:00",
          meta: {
            title: "Meetup Noturno"
          }
        }
      ]
    },
    location: {
      name: "Coworking Tech Hub",
      address: "Rua dos Devs, 123"
    },
    organizerIds: ["org-10"],
    memberIds: ["usr-24", "usr-25", "usr-26", "usr-27"],
    projectIds: ["proj-18"],
    disciplineIds: ["disc-09"],
    conversationIds: [],
    members: [],
    settings: {
      visibility: "public",
    },
    createdAt: "2025-07-10T16:00:00Z",
    updatedAt: "2025-09-18T12:00:00Z"
  },
  {
    id: "evt-008",
    name: "Conferência de Sustentabilidade",
    slug: "conferencia-sustentabilidade",
    shortDescription: "Práticas sustentáveis e tecnologias verdes",
    description: "Discussões sobre práticas sustentáveis e tecnologias verdes.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-11-10",
      endDate: "2025-11-11",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-008",
          recurrence: "daily",
          startTime: "09:00",
          endTime: "18:00",
          interval: 1,
          meta: {
            title: "Conferência"
          }
        }
      ]
    },
    location: {
      name: "Parque Ecológico",
      address: "Estrada Verde, Km 5"
    },
    organizerIds: ["org-11"],
    memberIds: ["usr-28", "usr-29", "usr-30"],
    projectIds: ["proj-19", "proj-20"],
    disciplineIds: ["disc-10"],
    conversationIds: ["conv-06"],
    members: [],
    settings: {
      visibility: "public",
    },
    createdAt: "2025-08-05T10:00:00Z",
    updatedAt: "2025-09-25T14:15:00Z"
  },
  {
    id: "evt-009",
    name: "Maratona de Empreendedorismo",
    slug: "maratona-empreendedorismo",
    shortDescription: "Desenvolvimento de planos de negócio",
    description: "Evento intensivo para desenvolvimento de planos de negócio e pitches.",
    isPublished: false,
    status: "draft" as EventStatus,
    image: null,
    period: {
      startDate: "2025-12-15",
      endDate: "2025-12-16",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-009",
          recurrence: "daily",
          startTime: "08:00",
          endTime: "20:00",
          interval: 1,
          meta: {
            title: "Maratona"
          }
        }
      ]
    },
    location: {
      name: "Incubadora de Startups",
      address: "Av. Empreendedor, 888"
    },
    organizerIds: ["org-12"],
    memberIds: ["usr-31", "usr-32"],
    projectIds: ["proj-21", "proj-22", "proj-23"],
    disciplineIds: ["disc-11"],
    conversationIds: [],
    members: [],
    settings: {
      visibility: "private"
    },
    createdAt: "2025-09-01T11:00:00Z",
    updatedAt: "2025-09-26T16:00:00Z"
  },
  {
    id: "evt-010",
    name: "Festival de Games e E-sports",
    slug: "festival-games-esports",
    shortDescription: "Competições e exposição de games",
    description: "Competições de jogos eletrônicos e exposição da indústria de games.",
    isPublished: true,
    status: "upcoming" as EventStatus,
    image: null,
    period: {
      startDate: "2025-11-28",
      endDate: "2025-11-30",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-010",
          recurrence: "daily",
          startTime: "10:00",
          endTime: "22:00",
          interval: 1,
          meta: {
            title: "Festival Diário"
          }
        }
      ]
    },
    location: {
      name: "Arena Digital",
      address: "Complexo Esportivo, Portão 3"
    },
    organizerIds: ["org-13", "org-14"],
    memberIds: ["usr-33", "usr-34", "usr-35", "usr-36", "usr-37", "usr-38", "usr-39"],
    projectIds: ["proj-24", "proj-25", "proj-26", "proj-27", "proj-28"],
    disciplineIds: ["disc-12"],
    conversationIds: ["conv-07"],
    members: [],
    settings: {
      visibility: "public"
    },
    createdAt: "2025-09-10T15:00:00Z",
    updatedAt: "2025-09-27T13:45:00Z"
  }
];