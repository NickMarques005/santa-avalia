import type {
  AcademicEvent,
  EventMember,
} from "@/features/events/types/event.types";
import { EventCompactResources } from "../../features/events/types/event.compact.resources.types";
import { Project } from "../../features/projects/types/project.types";

const nowIso = (offsetMs = 0) => new Date(Date.now() - offsetMs).toISOString();

export const mockEventMembers: EventMember[] = [
  {
    id: "u-01",
    username: "jdoe",
    email: "jdoe@example.com",
    name: "João Doe",
    role: "gerente",
    avatar: undefined,
    isOrganizer: false,
  },
  {
    id: "u-02",
    username: "maria",
    email: "maria@example.com",
    name: "Maria Silva",
    role: "avaliador",
    avatar: undefined,
    isOrganizer: false,
  },
  {
    id: "u-03",
    username: "pedro",
    email: "pedro@example.com",
    name: "Pedro Almeida",
    role: "administrador",
    avatar: undefined,
    isOrganizer: false,
  },
];

export const mockAcademicEvent: AcademicEvent = {
  id: "evt-mock-001",
  name: "Congresso Mock de Ciência e Tecnologia",
  slug: "congresso-mock-ciencia",
  shortDescription:
    "Um congresso fictício para demonstrar o layout e interações.",
  description:
    "Este é um evento de exemplo cuidadosamente elaborado para servir como ambiente de desenvolvimento e demonstração da plataforma. Nele você encontrará uma programação variada composta por sessões temáticas, palestras, oficinas práticas e encontros de networking, todos pensados para simular cenários reais de uso. Pessoas com diferentes perfis participam — desde organizadores até palestrantes e público participante — o que permite testar fluxos de inscrição, comunicação e interação. Além disso, há recursos como listas de membros, projetos vinculados e horários com repetição, oferecendo flexibilidade para experimentar recursos avançados. O objetivo é fornecer um conjunto completo de dados e situações para validar funcionalidades, identificar melhorias e treinar equipes antes de implantar eventos reais. Use este espaço para explorar, ajustar configurações e validar integrações com calma e segurança.",
  period: {
    startDate: "2025-09-01",
    endDate: "2025-09-03",
    timezone: "America/Sao_Paulo",
    slots: [
      {
        id: "slot-1",
        recurrence: "single",
        date: "2025-09-01",
        startTime: "09:00",
        endTime: "12:00",
        meta: { title: "Abertura" },
      },
      {
        id: "slot-2",
        recurrence: "single",
        date: "2025-09-02",
        startTime: "14:00",
        endTime: "17:00",
        meta: { title: "Sessão de Pôsteres" },
      },
    ],
  },
  location: {
    name: "Auditório Central",
    address: "Av. Exemplo, 123",
    latitude: -23.9605,
    longitude: -46.3332,
  },
  image: null,
  organizerIds: ["u-03"],
  memberIds: mockEventMembers.map((m) => m.id),
  projectIds: ["proj-1", "proj-2"],
  settings: {
    visibility: "public",
    registration: { enabled: true, requireApproval: false },
  },
  isPublished: true,
  status: "upcoming",
  members: mockEventMembers,
  // audit & lifecycle
  createdAt: nowIso(1000 * 60 * 60 * 24 * 90),
  updatedAt: nowIso(1000 * 60 * 60 * 12),
  isDeleted: false,
  isArchived: false,
};

export const mockEventCompactResources: EventCompactResources = {
  projects: {
    items: [
      {
        id: "proj-1",
        name: "Sistema de Gerenciamento Escolar",
        status: "submitted",
        avatarUrl:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80",
      },
      {
        id: "proj-2",
        name: "App de Monitoramento Ambiental",
        status: "evaluated",
        avatarUrl:
          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80",
      },
      {
        id: "proj-3",
        name: "Plataforma de E-learning",
        status: "submitted",
        avatarUrl:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&q=80",
      },
      {
        id: "proj-4",
        name: "Sistema de IoT para Smart Home",
        status: "draft",
        avatarUrl:
          "https://images.unsplash.com/photo-1558002038-1055907df827?w=500&q=80",
      },
      {
        id: "proj-5",
        name: "Aplicativo de Saúde Mental",
        status: "evaluated",
        avatarUrl:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80",
      },
    ],
    total: 25,
  },

  forms: {
    items: [
      {
        id: "form-101",
        title: "Formulário de Avaliação Técnica",
        formSnapshotUrl:
          "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=500&q=80",
      },
      {
        id: "form-201",
        title: "Avaliação de Apresentação Oral",
        formSnapshotUrl:
          "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=500&q=80",
      },
      {
        id: "form-401",
        title: "Rubrica de Poster Científico",
      },
    ],
    total: 7,
  },

  disciplines: {
    items: [
      {
        id: "disc-1",
        name: "Engenharia de Software",
        imageUrl:
          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80",
      },
      {
        id: "disc-2",
        name: "Banco de Dados",
        // sem imageUrl → mostra initial "B" no card regular
      },
      {
        id: "disc-3",
        name: "Inteligência Artificial",
        imageUrl:
          "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=500&q=80",
      },
      {
        id: "disc-4",
        name: "Desenvolvimento Mobile",
        // sem imageUrl → mostra initial "D"
      },
      {
        id: "disc-5",
        name: "Redes de Computadores",
        imageUrl:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
      },
    ],
    total: 12,
  },

  evaluations: {
    items: [
      {
        id: "eval-1",
        title: "Avaliação Final - Projeto 1",
        projectName: "Sistema Escolar",
        finalGrade: 9.5,
        status: "completed",
        projectAvatarUrl:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80",
      },
      {
        id: "eval-2",
        title: "Avaliação Parcial - Projeto 2",
        projectName: "App Ambiental",
        finalGrade: 8.7,
        status: "completed",
        projectAvatarUrl:
          "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80",
      },
      {
        id: "eval-3",
        title: "Apresentação - Projeto 3",
        projectName: "E-learning",
        finalGrade: 9.2,
        status: "in_progress",
      },
    ],
    total: 18,
  },

  reports: {
    items: [
      {
        id: "rep-1",
        title: "Relatório Geral de Avaliações",
        type: "evaluation",
        status: "ready",
        format: "pdf",
      },
      {
        id: "rep-2",
        title: "Análise de Desempenho por Disciplina",
        type: "comparative",
        status: "ready",
        format: "xlsx",
      },
      {
        id: "rep-3",
        title: "Estatísticas de Participação",
        type: "event",
        status: "requested",
        format: "csv",
      },
      {
        id: "rep-4",
        title: "Notas Finais Consolidadas",
        type: "evaluation",
        status: "ready",
        format: "pdf",
      },
      {
        id: "rep-5",
        title: "Relatório de Projetos Submetidos",
        type: "project",
        status: "ready",
        format: "xlsx",
      },
    ],
    total: 8,
  },
};

export function makeEventMockWithSlug(slug?: string): AcademicEvent {
  if (!slug) return mockAcademicEvent;
  return { ...mockAcademicEvent, slug };
}

export async function fetchEventCompactResources(): Promise<EventCompactResources> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return mockEventCompactResources;
}

export async function fetchEventProjects(
  eventId?: string,
  opts?: { page?: number; pageSize?: number },
): Promise<{ items: Project[]; total: number }> {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const baseDate = Date.now();

  const projects: Project[] = [
    {
      id: "proj-1",
      name: "Sistema de Gerenciamento Escolar",
      avatarUrl:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=500&q=80",
      description: "Projeto para gestão acadêmica",
      groupMembers: [
        {
          id: "u-01",
          name: "João Doe",
          email: "jdoe@example.com",
          isLeader: true,
        },
        { id: "u-02", name: "Maria Silva", email: "maria@example.com" },
      ],
      formIds: ["form-101", "form-102", "form-103"], // mais forms
      evaluationIds: ["eval-101", "eval-102"], // avaliações linkadas
      eventId: eventId ?? "evt-mock-001",
      disciplineIds: ["disc-1", "disc-2"], // múltiplas disciplinas
      totalGrade: 89.4,
      status: "submitted",
      submissionDate: new Date(
        baseDate - 1000 * 60 * 60 * 24 * 3,
      ).toISOString(),
      compactDisciplines: [
        { id: "disc-1", name: "Engenharia de Software" },
        { id: "disc-2", name: "Banco de Dados" },
      ],
      createdAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 30).toISOString(),
      updatedAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 2).toISOString(),
    },
    {
      id: "proj-2",
      name: "App de Monitoramento Ambiental",
      avatarUrl:
        "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80",
      description: "App mobile para monitoramento de parâmetros ambientais",
      groupMembers: [{ id: "u-03", name: "Pedro Almeida", isLeader: true }],
      formIds: ["form-201"],
      evaluationIds: ["eval-201", "eval-202", "eval-203"],
      eventId: eventId ?? "evt-mock-001",
      disciplineIds: ["disc-3"],
      totalGrade: 92.1,
      status: "evaluated",
      submissionDate: new Date(
        baseDate - 1000 * 60 * 60 * 24 * 10,
      ).toISOString(),
      compactDisciplines: [{ id: "disc-3", name: "Inteligência Artificial" }],
      createdAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 40).toISOString(),
      updatedAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 5).toISOString(),
    },
    {
      id: "proj-3",
      name: "Plataforma de E-learning",
      image: undefined,
      description:
        "Plataforma com conteúdo interativo e avaliações automatizadas",
      groupMembers: [
        { id: "u-01", name: "João Doe" },
        { id: "u-02", name: "Maria Silva" },
      ],
      formIds: ["form-301", "form-302"],
      evaluationIds: [], // ainda sem avaliações
      eventId: eventId ?? "evt-mock-001",
      disciplineIds: ["disc-2", "disc-4"],
      totalGrade: null,
      status: "draft",
      submissionDate: null,
      compactDisciplines: [
        { id: "disc-2", name: "Banco de Dados" },
        { id: "disc-4", name: "Desenvolvimento Mobile" },
      ],
      createdAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 5).toISOString(),
      updatedAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 1).toISOString(),
    },
    {
      id: "proj-4",
      name: "Sistema de IoT para Smart Home",
      image: undefined,
      description: "Integração de sensores e automações residenciais",
      groupMembers: [{ id: "u-04", name: "Ana Pereira", isLeader: true }],
      formIds: ["form-401", "form-402", "form-403", "form-404"],
      evaluationIds: ["eval-401"],
      eventId: eventId ?? "evt-mock-001",
      disciplineIds: ["disc-4", "disc-5"],
      totalGrade: 78.2,
      status: "submitted",
      submissionDate: new Date(
        baseDate - 1000 * 60 * 60 * 24 * 12,
      ).toISOString(),
      compactDisciplines: [
        { id: "disc-4", name: "Desenvolvimento Mobile" },
        { id: "disc-5", name: "Redes de Computadores" },
      ],
      createdAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 60).toISOString(),
      updatedAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 7).toISOString(),
    },
    {
      id: "proj-5",
      name: "Aplicativo de Saúde Mental",
      avatarUrl:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&q=80",
      description: "App com recursos de suporte e acompanhamento",
      groupMembers: [{ id: "u-05", name: "Lucas Martins" }],
      formIds: ["form-501"],
      evaluationIds: ["eval-501", "eval-502"],
      eventId: eventId ?? "evt-mock-001",
      disciplineIds: ["disc-6"],
      totalGrade: 88.0,
      status: "evaluated",
      submissionDate: new Date(
        baseDate - 1000 * 60 * 60 * 24 * 20,
      ).toISOString(),
      compactDisciplines: [{ id: "disc-6", name: "Psicologia Aplicada" }],
      createdAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 80).toISOString(),
      updatedAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 3).toISOString(),
    },
    {
      id: "proj-6",
      name: "Ferramenta de Visualização de Dados",
      image: undefined,
      description: "Dashboards e relatórios interativos",
      groupMembers: [{ id: "u-06", name: "Mariana Costa" }],
      formIds: ["form-601", "form-602"],
      evaluationIds: ["eval-601"],
      eventId: eventId ?? "evt-mock-001",
      disciplineIds: ["disc-1", "disc-3"],
      totalGrade: null,
      status: "draft",
      submissionDate: null,
      compactDisciplines: [
        { id: "disc-1", name: "Engenharia de Software" },
        { id: "disc-3", name: "Inteligência Artificial" },
      ],
      createdAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 15).toISOString(),
      updatedAt: new Date(baseDate - 1000 * 60 * 60 * 24 * 2).toISOString(),
    },
  ];

  const total = 25;

  return { items: projects, total };
}
