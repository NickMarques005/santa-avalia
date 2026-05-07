// liveEventProjectsMockData.ts
import type { Project } from "@/shared/types/features/project/project.types";

const liveEventProjectsMock: Project[] = [
  {
    id: "live-proj-1",
    name: "Sistema de Gestão Escolar Inteligente",
    description: "Plataforma completa para gestão de notas, frequência e comunicação escola-família com IA",
    status: "presented",
    image: {
      url: "https://picsum.photos/seed/proj1/400/300",
      imageId: "img-proj-1"
    },
    groupMembers: [
      {
        id: "u1",
        name: "Maria Silva",
        email: "maria.silva@escola.com",
        ra: "2023001",
        avatar: "https://i.pravatar.cc/150?img=1",
        isLeader: true
      },
      {
        id: "u2",
        name: "João Santos",
        email: "joao.santos@escola.com",
        ra: "2023002",
        avatar: "https://i.pravatar.cc/150?img=2",
        isLeader: false
      },
    ],
    formIds: ["form-tech-eval-1", "form-presentation-1"],
    evaluationIds: ["eval-1", "eval-2"],
    disciplineIds: ["disc-prog", "disc-db"],
    compactDisciplines: [
      { id: "disc-prog", name: "Programação Avançada" },
      { id: "disc-db", name: "Banco de Dados" },
    ],
    totalGrade: 9.2,
    eventId: "evt-live-1",
    submissionDate: new Date("2025-01-08T14:30:00").toISOString(),
    createdAt: new Date("2025-01-01T10:00:00").toISOString(),
    updatedAt: new Date("2025-01-08T16:45:00").toISOString(),
  },
  {
    id: "live-proj-2",
    name: "App de Saúde Mental e Bem-Estar",
    description: "Aplicativo mobile para acompanhamento de bem-estar emocional, meditação guiada e journaling",
    status: "submitted",
    image: {
      url: "https://picsum.photos/seed/proj2/400/300",
      imageId: "img-proj-2"
    },
    groupMembers: [
      {
        id: "u3",
        name: "Ana Costa",
        email: "ana.costa@escola.com",
        ra: "2023003",
        avatar: "https://i.pravatar.cc/150?img=3",
        isLeader: true
      },
    ],
    formIds: ["form-tech-eval-2"],
    evaluationIds: ["eval-3"],
    disciplineIds: ["disc-mobile", "disc-ux"],
    compactDisciplines: [
      { id: "disc-mobile", name: "Desenvolvimento Mobile" },
      { id: "disc-ux", name: "UX/UI Design" },
    ],
    totalGrade: 8.5,
    eventId: "evt-live-1",
    submissionDate: new Date("2025-01-09T09:15:00").toISOString(),
    createdAt: new Date("2025-01-02T11:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T10:30:00").toISOString(),
  },
  {
    id: "live-proj-3",
    name: "E-commerce Sustentável Zero Waste",
    description: "Marketplace focado em produtos eco-friendly e sustentáveis com sistema de pontos verdes",
    status: "presented",
    image: {
      url: "https://picsum.photos/seed/proj3/400/300",
      imageId: "img-proj-3"
    },
    groupMembers: [
      {
        id: "u4",
        name: "Pedro Lima",
        email: "pedro.lima@escola.com",
        ra: "2023004",
        avatar: "https://i.pravatar.cc/150?img=4",
        isLeader: true
      },
      {
        id: "u5",
        name: "Julia Alves",
        email: "julia.alves@escola.com",
        ra: "2023005",
        avatar: "https://i.pravatar.cc/150?img=5",
        isLeader: false
      },
      {
        id: "u6",
        name: "Carlos Dias",
        email: "carlos.dias@escola.com",
        ra: "2023006",
        avatar: "https://i.pravatar.cc/150?img=6",
        isLeader: false
      },
    ],
    formIds: ["form-innovation-1", "form-business-1"],
    evaluationIds: ["eval-4", "eval-5"],
    disciplineIds: ["disc-prog", "disc-marketing", "disc-sustain"],
    compactDisciplines: [
      { id: "disc-prog", name: "Programação Avançada" },
      { id: "disc-marketing", name: "Marketing Digital" },
      { id: "disc-sustain", name: "Sustentabilidade" },
    ],
    totalGrade: 9.7,
    eventId: "evt-live-1",
    submissionDate: new Date("2025-01-09T13:00:00").toISOString(),
    createdAt: new Date("2025-01-03T09:30:00").toISOString(),
    updatedAt: new Date("2025-01-09T14:20:00").toISOString(),
  },
  {
    id: "live-proj-4",
    name: "Gerenciador de Finanças Pessoais",
    description: "Sistema inteligente para controle de gastos, investimentos e planejamento financeiro pessoal",
    status: "draft",
    groupMembers: [
      {
        id: "u7",
        name: "Fernanda Rocha",
        email: "fernanda.rocha@escola.com",
        ra: "2023007",
        avatar: "https://i.pravatar.cc/150?img=7",
        isLeader: true
      },
    ],
    formIds: ["form-tech-eval-3"],
    evaluationIds: [],
    disciplineIds: ["disc-prog"],
    compactDisciplines: [
      { id: "disc-prog", name: "Programação Avançada" },
    ],
    totalGrade: null,
    eventId: "evt-live-1",
    submissionDate: null,
    createdAt: new Date("2025-01-05T15:00:00").toISOString(),
    updatedAt: new Date("2025-01-07T11:30:00").toISOString(),
  },
  {
    id: "live-proj-5",
    name: "Plataforma EAD com Gamificação",
    description: "LMS completo com gamificação, certificados digitais e acompanhamento de progresso em tempo real",
    status: "presented",
    image: {
      url: "https://picsum.photos/seed/proj5/400/300",
      imageId: "img-proj-5"
    },
    groupMembers: [
      {
        id: "u8",
        name: "Roberto Mendes",
        email: "roberto.mendes@escola.com",
        ra: "2023008",
        avatar: "https://i.pravatar.cc/150?img=8",
        isLeader: true
      },
      {
        id: "u9",
        name: "Camila Souza",
        email: "camila.souza@escola.com",
        ra: "2023009",
        avatar: "https://i.pravatar.cc/150?img=9",
        isLeader: false
      },
    ],
    formIds: ["form-tech-eval-4", "form-presentation-2"],
    evaluationIds: ["eval-6", "eval-7"],
    disciplineIds: ["disc-prog", "disc-ux", "disc-gestao"],
    compactDisciplines: [
      { id: "disc-prog", name: "Programação Avançada" },
      { id: "disc-ux", name: "UX/UI Design" },
      { id: "disc-gestao", name: "Gestão de Projetos" },
    ],
    totalGrade: 8.9,
    eventId: "evt-live-1",
    submissionDate: new Date("2025-01-09T11:00:00").toISOString(),
    createdAt: new Date("2025-01-04T08:45:00").toISOString(),
    updatedAt: new Date("2025-01-09T12:15:00").toISOString(),
  },
  {
    id: "live-proj-6",
    name: "IoT para Agricultura de Precisão",
    description: "Sistema de sensores IoT para monitoramento de solo, clima e otimização de irrigação",
    status: "presented",
    image: {
      url: "https://picsum.photos/seed/proj6/400/300",
      imageId: "img-proj-6"
    },
    groupMembers: [
      {
        id: "u10",
        name: "Lucas Ferreira",
        email: "lucas.ferreira@escola.com",
        ra: "2023010",
        avatar: "https://i.pravatar.cc/150?img=10",
        isLeader: true
      },
      {
        id: "u11",
        name: "Beatriz Oliveira",
        email: "beatriz.oliveira@escola.com",
        ra: "2023011",
        avatar: "https://i.pravatar.cc/150?img=11",
        isLeader: false
      },
    ],
    formIds: ["form-tech-eval-5"],
    evaluationIds: ["eval-8"],
    disciplineIds: ["disc-iot", "disc-prog"],
    compactDisciplines: [
      { id: "disc-iot", name: "Internet das Coisas" },
      { id: "disc-prog", name: "Programação Avançada" },
    ],
    totalGrade: 9.4,
    eventId: "evt-live-1",
    submissionDate: new Date("2025-01-08T16:30:00").toISOString(),
    createdAt: new Date("2025-01-02T14:00:00").toISOString(),
    updatedAt: new Date("2025-01-08T17:45:00").toISOString(),
  },
  {
    id: "live-proj-7",
    name: "Assistente Virtual para Idosos",
    description: "Interface conversacional com IA para auxiliar idosos em tarefas diárias e lembretes de medicação",
    status: "submitted",
    groupMembers: [
      {
        id: "u12",
        name: "Mariana Santos",
        email: "mariana.santos@escola.com",
        ra: "2023012",
        avatar: "https://i.pravatar.cc/150?img=12",
        isLeader: true
      },
    ],
    formIds: ["form-social-impact-1"],
    evaluationIds: [],
    disciplineIds: ["disc-ia", "disc-ux"],
    compactDisciplines: [
      { id: "disc-ia", name: "Inteligência Artificial" },
      { id: "disc-ux", name: "UX/UI Design" },
    ],
    totalGrade: null,
    eventId: "evt-live-1",
    submissionDate: new Date("2025-01-09T15:20:00").toISOString(),
    createdAt: new Date("2025-01-06T10:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T15:45:00").toISOString(),
  },
  {
    id: "live-proj-8",
    name: "Blockchain para Cadeia Produtiva",
    description: "Sistema de rastreabilidade de produtos usando blockchain para garantir autenticidade",
    status: "not_presented",
    groupMembers: [
      {
        id: "u13",
        name: "Rafael Costa",
        email: "rafael.costa@escola.com",
        ra: "2023013",
        avatar: "https://i.pravatar.cc/150?img=13",
        isLeader: true
      },
      {
        id: "u14",
        name: "Thiago Lima",
        email: "thiago.lima@escola.com",
        ra: "2023014",
        avatar: "https://i.pravatar.cc/150?img=14",
        isLeader: false
      },
    ],
    formIds: ["form-tech-eval-6"],
    evaluationIds: [],
    disciplineIds: ["disc-blockchain", "disc-prog"],
    compactDisciplines: [
      { id: "disc-blockchain", name: "Blockchain" },
      { id: "disc-prog", name: "Programação Avançada" },
    ],
    totalGrade: null,
    eventId: "evt-live-1",
    submissionDate: new Date("2025-01-07T09:00:00").toISOString(),
    createdAt: new Date("2025-01-03T13:30:00").toISOString(),
    updatedAt: new Date("2025-01-07T10:15:00").toISOString(),
  },
];

export const mockFetchLiveEventProjects = async (
  eventId: string,
  opts?: { page?: number; pageSize?: number }
): Promise<{ items: Project[]; total: number }> => {
  const { page = 1, pageSize = 20 } = opts ?? {};

  // Simula delay de rede
  await new Promise((r) => setTimeout(r, 800));

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const items = liveEventProjectsMock.slice(start, end);

  return {
    items,
    total: liveEventProjectsMock.length,
  };
};