// src/shared/mocks/mockNextEvents.ts
import { AcademicEvent } from "@/features/events/types/event.types";

const mockNextEvents: AcademicEvent[] = [
  {
    id: "evt-1",
    name: "Mostra de Projetos Acadêmicos 2025",
    slug: "mostra-projetos-academicos-2025",
    shortDescription: "Apresentações de projetos desenvolvidos por alunos.",
    description:
      "Evento com apresentações de projetos acadêmicos das diferentes turmas do curso. Haverá bancas avaliadoras e premiação.",
    period: {
      id: "period-1",
      // start/end com ISO completo (data + hora + offset -03:00)
      startDate: "2025-06-14T17:00:00-03:00",
      endDate: "2025-06-14T20:00:00-03:00",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-1-1",
          recurrence: "single",
          date: "2025-06-14",
          startTime: "17:00",
          endTime: "20:00",
          meta: {
            title: "Sessão Principal",
            locationName: "Auditório Central - Bloco A",
          },
        },
      ],
      meta: {
        name: "Sessão Única",
      },
    },
    location: {
      name: "Auditório Central - Bloco A",
      address: "Campus Universitário, Bloco A, Auditório Central",
      latitude: -23.55052,
      longitude: -46.633308,
    },
    image: null,
    organizerIds: ["u1"],
    memberIds: ["u1", "u2", "u3", "u4"],
    disciplineIds: [],
    projectIds: [],
    settings: undefined,
    isPublished: false,
    publishedAt: undefined,
    status: "upcoming",
    createdAt: "2025-05-20T09:00:00.000Z",
    updatedAt: "2025-05-25T12:00:00.000Z",
    members: [
      {
        id: "u1",
        username: "ana.001",
        email: "ana@email.com",
        name: "Ana Lima",
        avatar: "",
        role: "administrador",
        recentEvents: [],
      },
      {
        id: "u2",
        username: "carlos.002",
        email: "carlos@email.com",
        name: "Carlos Silva",
        avatar: "",
        role: "avaliador",
        recentEvents: [],
      },
      {
        id: "u3",
        username: "bruna.003",
        email: "bruna@email.com",
        name: "Bruna Costa",
        avatar: "",
        role: "avaliador",
        recentEvents: [],
      },
      {
        id: "u4",
        username: "eduardo.004",
        email: "eduardo@email.com",
        name: "Eduardo Lima",
        avatar: "",
        role: "gerente",
        recentEvents: [],
      },
    ],
  },

  {
    id: "evt-2",
    name: "Hackathon de Soluções Criativas",
    slug: "hackathon-solucoes-criativas-2025",
    shortDescription: "Projetos para resolver problemas reais em equipe.",
    description:
      "Apresentações focadas em soluções criativas para problemas reais — equipes mostram protótipos e resultados.",
    period: {
      id: "period-2",
      startDate: "2025-06-21T14:30:00-03:00",
      endDate: "2025-06-21T17:30:00-03:00",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-2-1",
          recurrence: "single",
          date: "2025-06-21",
          startTime: "14:30",
          endTime: "17:30",
          meta: { title: "Sessão Hackathon" },
        },
      ],
    },
    location: {
      name: "Sala 204 - Bloco C",
      address: "Campus Universitário, Bloco C, Sala 204",
    },
    image: null,
    organizerIds: ["u5"],
    memberIds: ["u5", "u6"],
    disciplineIds: [],
    projectIds: [],
    settings: undefined,
    isPublished: false,
    publishedAt: undefined,
    status: "upcoming",
    createdAt: "2025-05-22T10:15:00.000Z",
    updatedAt: "2025-05-23T11:30:00.000Z",
    members: [
      {
        id: "u5",
        username: "diego.005",
        email: "diego@email.com",
        name: "Diego Matos",
        avatar: "",
        role: "administrador",
        recentEvents: [],
      },
      {
        id: "u6",
        username: "luciana.006",
        email: "luciana@email.com",
        name: "Luciana Prado",
        avatar: "",
        role: "avaliador",
        recentEvents: [],
      },
    ],
  },

  {
    id: "evt-3",
    name: "Jornada Interdisciplinar 2025",
    slug: "jornada-interdisciplinar-2025",
    shortDescription: "Apresentações e debates entre cursos.",
    description:
      "Evento com projetos de diferentes cursos e áreas, mesas redondas e pôsteres. Público e convidados especiais.",
    period: {
      id: "period-3",
      startDate: "2025-07-01T10:00:00-03:00",
      endDate: "2025-07-03T12:30:00-03:00",
      timezone: "America/Sao_Paulo",
      slots: [
        {
          id: "slot-3-1",
          recurrence: "single",
          date: "2025-07-01",
          startTime: "10:00",
          endTime: "12:30",
          meta: { title: "Sessão Manhã" },
        },
      ],
    },
    location: {
      name: "Laboratório de Inovação - Bloco E",
      address: "Campus Universitário, Bloco E, Laboratório de Inovação",
    },
    image: null,
    organizerIds: ["u7"],
    memberIds: ["u7"],
    disciplineIds: [],
    projectIds: [],
    settings: undefined,
    isPublished: false,
    publishedAt: undefined,
    status: "upcoming",
    createdAt: "2025-05-28T08:00:00.000Z",
    updatedAt: "2025-05-30T09:10:00.000Z",
    members: [
      {
        id: "u7",
        username: "fernanda.007",
        email: "fernanda@email.com",
        name: "Fernanda Dias",
        avatar: "",
        role: "administrador",
        recentEvents: [],
      },
    ],
  },
];

export default mockNextEvents;