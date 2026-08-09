import {
  ProjectGroupMember,
  ProjectStatus,
} from "@/features/projects/types/project.types";
import {
  EditEvaluationItem,
  EditFormItem,
  EditReportItem,
  LinkageGapItem,
  ResourceBadgeVariant,
  ResourceKind,
  ResourceOverviewItem,
  ResourceOverviewStats,
  ResourceReadinessEntry,
  ResourceCompositionEntry,
  TeamWorkloadEntry,
} from "../types/edit/resource/resource-overview.types";
import { EditProjectItem } from "../types/edit/project/edit-project.types";
import { EditDisciplineItem } from "../types/edit/discipline/discipline.types";
import { EventActivity } from "@/features/activities/types/activity.types";

const EVENT_ID = "ev-feira-ciencias-2025";
const EVENT_NAME = "Feira de Ciências 2025";

const iso = (daysAgo: number, hour = 10) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
};

// ---------------------------------------------------------------------
// Membros — alguns com avatar, um sem (testa fallback de iniciais)
// ---------------------------------------------------------------------
const MEMBER_POOL: Record<string, ProjectGroupMember> = {
  ana: {
    id: "u1",
    name: "Ana Clara Souza",
    avatar: "https://i.pravatar.cc/150?img=32",
    isLeader: true,
  },
  lucas: {
    id: "u2",
    name: "Lucas Martins",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  beatriz: {
    id: "u3",
    name: "Beatriz Almeida",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  rafael: {
    id: "u4",
    name: "Rafael Costa",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
  fernanda: {
    id: "u5",
    name: "Fernanda Lima",
    avatar: "https://i.pravatar.cc/150?img=45",
  },
  pedro: { id: "u6", name: "Pedro Henrique" }, // sem avatar — testa fallback com iniciais
};

// Label/variant do status de FASE (só se aplica a projetos publicados —
// ver ProjectStatus em project.types.ts). Projeto em rascunho não tem fase.
const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  scheduled: "Agendado",
  in_progress: "Em andamento",
  incomplete: "Incompleto",
  presented: "Apresentado",
  not_presented: "Não apresentado",
};

const PROJECT_STATUS_VARIANT: Record<ProjectStatus, ResourceBadgeVariant> = {
  scheduled: "neutral",
  in_progress: "warning",
  incomplete: "warning",
  presented: "success",
  not_presented: "danger",
};

// ---------------------------------------------------------------------
// Projetos — 8 itens, alguns com imagem e outros sem (testa fallback)
// EditProjectItem não estende Project: é um DTO enxuto de listagem/gestão,
// sem formIds/disciplineIds/evaluationIds crus (ver edit-project.types.ts).
// disciplineCount/formCount vêm prontos do backend, sem trafegar arrays inteiros.
// createdAt/updatedAt via WithAudit, mesmo padrão de Project — todo projeto
// tem os dois preenchidos, mesmo sendo opcionais no tipo (ver nota em
// projectToOverviewItem sobre por que isso importa).
// disciplineCount varia propositalmente: alguns projetos com 1 disciplina
// (não mostra contador no card, só a tag basta) e outros com 2-3 (mostra
// "+N disciplinas"), para exercitar os dois estados do EditProjectGridCard.
// ---------------------------------------------------------------------
export const mockEditProjects: EditProjectItem[] = [
  {
    id: "proj-1",
    name: "Sistema de Gestão Acadêmica",
    description: "Plataforma web para gestão de alunos e disciplinas",
    avatarUrl: "https://picsum.photos/seed/gestao-academica/640/400",
    groupMembers: [
      MEMBER_POOL.ana,
      MEMBER_POOL.lucas,
      MEMBER_POOL.beatriz,
      MEMBER_POOL.rafael,
      MEMBER_POOL.fernanda,
    ],
    compactDisciplines: [
      { id: "disc-1", name: "Engenharia de Software" },
      { id: "disc-6", name: "Inteligência Artificial" },
    ],
    disciplineCount: 2,
    formCount: 1,
    isPublished: true,
    status: "presented",
    submissionDate: iso(53),
    avgGrade: 9.2,
    evaluationsCount: 4,
    pendingEvaluationsCount: 0,
    attachmentsCount: 5,
    nextScheduledEvaluationAt: null,
    presentedCount: 4,
    lastPresentedAt: iso(13),
    createdAt: iso(60),
    updatedAt: iso(0, 2),
  },
  {
    id: "proj-2",
    name: "App Mobile para Delivery",
    description: "Aplicativo mobile para pedidos de comida",
    avatarUrl: "https://picsum.photos/seed/delivery-app/640/400",
    groupMembers: [
      MEMBER_POOL.beatriz,
      MEMBER_POOL.ana,
      MEMBER_POOL.rafael,
      MEMBER_POOL.fernanda,
    ],
    compactDisciplines: [{ id: "disc-2", name: "Mobile" }],
    disciplineCount: 1,
    formCount: 1,
    isPublished: true,
    status: "incomplete",
    submissionDate: iso(55),
    avgGrade: null,
    evaluationsCount: 2,
    pendingEvaluationsCount: 2,
    attachmentsCount: 3,
    nextScheduledEvaluationAt: null,
    presentedCount: 2,
    lastPresentedAt: iso(14),
    createdAt: iso(58),
    updatedAt: iso(0, 3),
  },
  {
    id: "proj-3",
    name: "Dashboard de Analytics",
    description: "Painel de métricas e indicadores de desempenho",
    avatarUrl: "https://picsum.photos/seed/dashboard-analytics/640/400",
    groupMembers: [MEMBER_POOL.lucas, MEMBER_POOL.rafael, MEMBER_POOL.fernanda],
    compactDisciplines: [{ id: "disc-3", name: "Analytics" }],
    disciplineCount: 1,
    formCount: 0,
    isPublished: false,
    submissionDate: null,
    avgGrade: null,
    evaluationsCount: 0,
    pendingEvaluationsCount: 0,
    attachmentsCount: 2,
    nextScheduledEvaluationAt: null,
    presentedCount: 0,
    lastPresentedAt: null,
    createdAt: iso(50),
    updatedAt: iso(5),
  },
  {
    id: "proj-4",
    name: "E-commerce Platform",
    description: "Loja virtual completa com carrinho e pagamento",
    avatarUrl: "https://picsum.photos/seed/ecommerce-platform/640/400",
    groupMembers: [
      MEMBER_POOL.ana,
      MEMBER_POOL.beatriz,
      MEMBER_POOL.rafael,
      MEMBER_POOL.lucas,
      MEMBER_POOL.fernanda,
      MEMBER_POOL.pedro,
    ],
    compactDisciplines: [
      { id: "disc-7", name: "Desenvolvimento Web" },
      { id: "disc-1", name: "Engenharia de Software" },
      { id: "disc-5", name: "Banco de Dados" },
    ],
    disciplineCount: 3,
    formCount: 1,
    isPublished: true,
    status: "presented",
    submissionDate: iso(60),
    avgGrade: 9.8,
    evaluationsCount: 5,
    pendingEvaluationsCount: 0,
    attachmentsCount: 7,
    nextScheduledEvaluationAt: null,
    presentedCount: 5,
    lastPresentedAt: iso(18),
    createdAt: iso(64),
    updatedAt: iso(1, 9),
  },
  {
    id: "proj-5",
    name: "Sistema de Monitoramento IoT",
    description: "Plataforma para monitorar dispositivos IoT em tempo real",
    avatarUrl: "https://picsum.photos/seed/iot-monitoring/640/400",
    groupMembers: [MEMBER_POOL.lucas, MEMBER_POOL.fernanda],
    compactDisciplines: [{ id: "disc-4", name: "IoT" }],
    disciplineCount: 1,
    formCount: 0,
    isPublished: true,
    status: "not_presented",
    submissionDate: null,
    avgGrade: null,
    evaluationsCount: 0,
    pendingEvaluationsCount: 0,
    attachmentsCount: 1,
    nextScheduledEvaluationAt: null,
    presentedCount: 0,
    lastPresentedAt: null, // gera alerta de "em atenção"
    createdAt: iso(45),
    updatedAt: iso(1, 11),
  },
  {
    id: "proj-6",
    name: "Portal de Eventos",
    description: "Portal institucional para gestão de eventos",
    avatarUrl: "https://picsum.photos/seed/portal-eventos/640/400",
    groupMembers: [MEMBER_POOL.ana, MEMBER_POOL.rafael],
    compactDisciplines: [
      { id: "disc-7", name: "Desenvolvimento Web" },
      { id: "disc-6", name: "Inteligência Artificial" },
    ],
    disciplineCount: 2,
    formCount: 1,
    isPublished: true,
    status: "in_progress",
    submissionDate: iso(2),
    avgGrade: null,
    evaluationsCount: 1,
    pendingEvaluationsCount: 3,
    attachmentsCount: 4,
    nextScheduledEvaluationAt: iso(-2),
    presentedCount: 1,
    lastPresentedAt: iso(20),
    createdAt: iso(40),
    updatedAt: iso(3),
  },
  {
    id: "proj-7",
    name: "Sistema de Reservas Online",
    description: "Avaliação vinculada ao projeto Sistema de Reservas Online",
    // sem avatarUrl — testa o fallback (gradiente + ícone)
    groupMembers: [MEMBER_POOL.pedro],
    compactDisciplines: [{ id: "disc-1", name: "Engenharia de Software" }],
    disciplineCount: 1,
    formCount: 1,
    isPublished: true,
    status: "presented",
    submissionDate: iso(1),
    avgGrade: 9.5,
    evaluationsCount: 3,
    pendingEvaluationsCount: 0,
    attachmentsCount: 0,
    nextScheduledEvaluationAt: null,
    presentedCount: 3,
    lastPresentedAt: iso(1),
    createdAt: iso(35),
    updatedAt: iso(1),
  },
  {
    id: "proj-8",
    name: "Banco de Dados Acadêmico",
    description: "Modelagem e gerenciamento de bases de dados acadêmicas",
    // sem avatarUrl — testa o fallback (gradiente + ícone)
    groupMembers: [MEMBER_POOL.lucas, MEMBER_POOL.beatriz],
    compactDisciplines: [{ id: "disc-5", name: "Banco de Dados" }],
    disciplineCount: 1,
    formCount: 0,
    isPublished: false,
    submissionDate: null,
    avgGrade: null,
    evaluationsCount: 0,
    pendingEvaluationsCount: 0,
    attachmentsCount: 1,
    nextScheduledEvaluationAt: null,
    presentedCount: 0,
    lastPresentedAt: null,
    createdAt: iso(30),
    updatedAt: iso(1, 8),
  },
];

// ---------------------------------------------------------------------
// Disciplinas
// ---------------------------------------------------------------------
// projectsCount de cada disciplina reflete a contagem real de projetos que a
// referenciam em compactDisciplines (ver mockEditProjects acima) — mesma
// lógica que um COUNT(*) faria no backend a partir da tabela de vínculo.
export const mockEditDisciplines: EditDisciplineItem[] = [
  {
    id: "disc-1",
    name: "Engenharia de Software",
    description: "Princípios e práticas de desenvolvimento de software",
    isTemplate: false,
    avatarUrl: "https://picsum.photos/seed/disc-engenharia/300/300",
    projectsCount: 3, // proj-1, proj-4, proj-7
    academicResponsibleName: "Juliana Costa",
    academicResponsibleAvatarUrl: "https://i.pravatar.cc/150?img=44",
    createdAt: iso(90),
    updatedAt: iso(0, 8),
  },
  {
    id: "disc-2",
    name: "Mobile",
    description: "Desenvolvimento de aplicações para dispositivos móveis",
    isTemplate: false,
    projectsCount: 1, // proj-2
    // sem academicResponsibleName — testa o caso "não informado"
    createdAt: iso(85),
    updatedAt: iso(2),
  },
  {
    id: "disc-3",
    name: "Analytics",
    description: "Análise de dados e métricas de desempenho",
    isTemplate: false,
    projectsCount: 1, // proj-3
    // sem academicResponsibleName — testa o caso "não informado"
    createdAt: iso(80),
    updatedAt: iso(6),
  },
  {
    id: "disc-4",
    name: "IoT",
    description: "Internet das Coisas e sistemas embarcados",
    isTemplate: true,
    projectsCount: 1, // proj-5
    // sem academicResponsibleName — testa o caso "não informado"
    createdAt: iso(75),
    updatedAt: iso(1, 11),
  },
  {
    id: "disc-5",
    name: "Banco de Dados",
    description: "Modelagem e gerenciamento de bases de dados",
    isTemplate: true,
    avatarUrl: "https://picsum.photos/seed/disc-bancodados/300/300",
    projectsCount: 2, // proj-4, proj-8
    academicResponsibleName: "Carlos Mendes",
    academicResponsibleAvatarUrl: "https://i.pravatar.cc/150?img=51",
    createdAt: iso(88),
    updatedAt: iso(1, 6),
  },
  {
    id: "disc-6",
    name: "Inteligência Artificial",
    description: "Fundamentos de aprendizado de máquina aplicado",
    isTemplate: false,
    projectsCount: 2, // proj-1, proj-6
    // sem academicResponsibleName — testa o caso "não informado" (disciplina sem dono definido)
    createdAt: iso(70),
    updatedAt: iso(4),
  },
  {
    id: "disc-7",
    name: "Desenvolvimento Web",
    description: "Tecnologias frontend e backend para aplicações web",
    isTemplate: true,
    avatarUrl: "https://picsum.photos/seed/disc-web/300/300",
    projectsCount: 2, // proj-4, proj-6
    academicResponsibleName: "Fernanda Lima",
    academicResponsibleAvatarUrl: "https://i.pravatar.cc/150?img=45",
    createdAt: iso(65),
    updatedAt: iso(0, 6),
  },
  {
    id: "disc-8",
    name: "UX/UI Design",
    description: "Design de interfaces e experiência do usuário",
    isTemplate: false,
    projectsCount: 0, // nenhum projeto vinculado — testa "sem vínculo"
    // sem academicResponsibleName — testa o caso "não informado"
    createdAt: iso(20),
    updatedAt: iso(15),
  },
];

// ---------------------------------------------------------------------
// Forms
// ---------------------------------------------------------------------
export const mockEditForms: EditFormItem[] = [
  {
    id: "form-1",
    type: "event",
    title: "Formulário de Inscrição 2025",
    description: "Coleta de inscrições para o evento",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-1",
    projectName: "Sistema de Gestão Acadêmica",
    isPublished: true,
    status: "published",
    sectionsCount: 4,
    fieldCount: 15,
    activeUsers: [
      {
        id: "u1",
        name: "Ana Clara Souza",
        avatar: "https://i.pravatar.cc/150?img=32",
        role: "administrador",
      },
    ],
    createdAt: iso(70),
    updatedAt: iso(0, 5),
    createdBy: {
      id: "u1",
      role: "administrador",
      name: "Ana Clara Souza",
      avatar: "https://i.pravatar.cc/150?img=32",
    },
    responsesCount: 48,
  },
  {
    id: "form-2",
    type: "event",
    title: "Avaliação de Trabalhos",
    description: "Formulário de avaliação técnica dos projetos",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-2",
    projectName: "App Mobile para Delivery",
    isPublished: true,
    status: "published",
    sectionsCount: 5,
    fieldCount: 18,
    activeUsers: [],
    createdAt: iso(65),
    updatedAt: iso(1),
    createdBy: {
      id: "u4",
      role: "administrador",
      name: "Rafael Costa",
      avatar: "https://i.pravatar.cc/150?img=15",
    },
    responsesCount: 20,
  },
  {
    id: "form-3",
    type: "event",
    title: "Feedback do Participante",
    description: "Coleta o feedback dos avaliadores da banca",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-3",
    projectName: "Dashboard de Analytics",
    isPublished: false,
    status: "draft",
    sectionsCount: 5,
    fieldCount: 14,
    activeUsers: [
      {
        id: "u3",
        name: "Beatriz Almeida",
        avatar: "https://i.pravatar.cc/150?img=47",
        role:  "avaliador",
      },
      {
        id: "u4",
        name: "Rafael Costa",
        avatar: "https://i.pravatar.cc/150?img=15",
        role: "administrador",
      },
    ],
    createdAt: iso(20),
    updatedAt: iso(2),
    createdBy: {
      id: "u4",
      role: "administrador",
      name: "Rafael Costa",
      avatar: "https://i.pravatar.cc/150?img=15",
    },
    responsesCount: 12,
  },
  {
    id: "form-4",
    type: "event",
    title: "Submissão de Artigos",
    description: "Formulário para submissão de artigos científicos",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-4",
    projectName: "E-commerce Platform",
    isPublished: true,
    status: "published",
    sectionsCount: 4,
    fieldCount: 16,
    activeUsers: [
      {
        id: "u5",
        name: "Fernanda Lima",
        avatar: "https://i.pravatar.cc/150?img=45",
        role: "gerente",
      },
    ],
    createdAt: iso(60),
    updatedAt: iso(6),
    createdBy: {
      id: "u5",
      role: "gerente",
      name: "Fernanda Lima",
      avatar: "https://i.pravatar.cc/150?img=45",
    },
    responsesCount: 15,
  },
  {
    id: "form-5",
    type: "event",
    title: "Autorização de Menores",
    description: "Termo de autorização para participantes menores de idade",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-6",
    projectName: "Portal de Eventos",
    isPublished: false,
    status: "draft",
    sectionsCount: 2,
    fieldCount: 8,
    activeUsers: [],
    createdAt: iso(18),
    updatedAt: iso(5),
    createdBy: {
      id: "u2",
      role: "avaliador",
      name: "Lucas Martins",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    responsesCount: 0,
  },
  {
    id: "form-6",
    type: "event",
    title: "Controle de Acesso",
    description: "Formulário de credenciamento para operações do evento",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    projectId: "proj-7",
    projectName: "Sistema de Reservas Online",
    isPublished: false,
    status: "archived",
    sectionsCount: 2,
    fieldCount: 6,
    activeUsers: [],
    createdAt: iso(45),
    updatedAt: iso(7),
    createdBy: {
      id: "u1",
      role: "administrador",
      name: "Ana Clara Souza",
      avatar: "https://i.pravatar.cc/150?img=32",
    },
    responsesCount: 3,
  },
];

// ---------------------------------------------------------------------
// Avaliações
// ---------------------------------------------------------------------
export const mockEditEvaluations: EditEvaluationItem[] = [
  {
    id: "eval-1",
    formId: "form-1",
    projectId: "proj-7",
    evaluatorId: "u-bruno",
    eventId: EVENT_ID,
    answers: [],
    status: "completed",
    title: "Avaliação — Sistema de Reservas Online",
    projectName: "Sistema de Reservas Online",
    eventName: EVENT_NAME,
    finalGrade: 9.5,
    evaluatorName: "Bruno Silva",
    evaluatorAvatarUrl: "https://i.pravatar.cc/150?img=8",
    createdAt: iso(1),
    updatedAt: iso(1),
  },
];

// ---------------------------------------------------------------------
// Relatórios
// ---------------------------------------------------------------------
export const mockEditReports: EditReportItem[] = [
  {
    id: "report-1",
    title: "Desempenho Geral do Evento — Julho 2025",
    type: "event",
    format: "pdf",
    status: "persisted",
    description:
      "Visão geral de métricas, presença e contagem de avaliações por disciplina",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    autoGenerated: true,
    generatedByLabel: "Gerado por sistema",
    createdAt: iso(1),
    updatedAt: iso(1),
  },
  {
    id: "report-2",
    title: "Ranking de Inovação (Índice Composto)",
    type: "comparative",
    format: "xlsx",
    status: "persisted",
    description:
      "Índice composto calculado por expressão para ranquear projetos por inovação",
    eventId: EVENT_ID,
    eventName: EVENT_NAME,
    autoGenerated: true,
    generatedByLabel: "Gerado por sistema",
    createdAt: iso(2),
    updatedAt: iso(2),
  },
];

// ---------------------------------------------------------------------
// Linha do tempo/atenção/agenda — usados nos cards laterais
// ---------------------------------------------------------------------
export interface ResourceAttentionItem {
  id: string;
  title: string;
  description: string;
  severity: "danger" | "warning";
  kind: ResourceKind;
  avatarUrl?: string;
}

export const mockResourceAttentionItems: ResourceAttentionItem[] = [
  {
    id: "att-1",
    title: "Sistema de Monitoramento IoT",
    description: "sem apresentação agendada",
    severity: "danger",
    kind: "project",
    avatarUrl: "https://picsum.photos/seed/iot-monitoring/640/400",
  },
  {
    id: "att-2",
    title: "Formulário de Feedback da Banca",
    description: "requer aprovação",
    severity: "danger",
    kind: "form", // sem avatarUrl — testa o fallback preto/branco
  },
  {
    id: "att-3",
    title: "Relatório mensal — Maio 2025",
    description: "geração pendente",
    severity: "warning",
    kind: "report", // relatório nunca tem imagem — sempre fallback
  },
];

export const mockProjectAttentionItems: ResourceAttentionItem[] = [
  {
    id: "patt-1",
    title: "Monitoramento IoT",
    description: "Sem apresentação agendada. Definir data da apresentação.",
    severity: "danger",
    kind: "project",
    avatarUrl: "https://picsum.photos/seed/iot-monitoring/640/400",
  },
  {
    id: "patt-2",
    title: "Dashboard de Analytics",
    description: "Progresso abaixo do esperado. Última atualização há 5 dias.",
    severity: "warning",
    kind: "project",
    avatarUrl: "https://picsum.photos/seed/dashboard-analytics/640/400",
  },
];

export interface UpcomingPresentationItem {
  id: string;
  title: string;
  day: string;
  month: string;
  weekday: string;
  time: string;
  location: string;
}

export const mockUpcomingPresentations: UpcomingPresentationItem[] = [
  {
    id: "pres-1",
    title: "Sistema de Gestão Acadêmica",
    day: "15",
    month: "MAI",
    weekday: "Quinta-feira",
    time: "14:00",
    location: "Auditório Principal",
  },
  {
    id: "pres-2",
    title: "App Mobile para Delivery",
    day: "16",
    month: "MAI",
    weekday: "Quinta-feira",
    time: "09:00",
    location: "Sala 02",
  },
  {
    id: "pres-3",
    title: "E-commerce Platform",
    day: "20",
    month: "MAI",
    weekday: "Terça-feira",
    time: "15:30",
    location: "Auditório Principal",
  },
];

export interface ActiveTeamMember {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  projectsCount: number;
}

export const mockActiveTeam: ActiveTeamMember[] = [
  {
    id: "u1",
    name: "Ana Clara Souza",
    role: "Coordenadora",
    avatarUrl: "https://i.pravatar.cc/150?img=32",
    projectsCount: 8,
  },
  {
    id: "u2",
    name: "Lucas Martins",
    role: "Professor",
    avatarUrl: "https://i.pravatar.cc/150?img=12",
    projectsCount: 6,
  },
  {
    id: "u3",
    name: "Beatriz Almeida",
    role: "Designer",
    avatarUrl: "https://i.pravatar.cc/150?img=47",
    projectsCount: 5,
  },
  {
    id: "u4",
    name: "Rafael Costa",
    role: "Desenvolvedor",
    avatarUrl: "https://i.pravatar.cc/150?img=15",
    projectsCount: 4,
  },
];

// ---------------------------------------------------------------------
// Distribuição / status — números "de design" (o mock de itens é pequeno
// de propósito; em produção esses totais vêm de agregação no backend)
// ---------------------------------------------------------------------
export const mockResourceStats: ResourceOverviewStats = {
  totalResources: 31,
  pendingReview: 5,
  updatedThisWeek: 12,
  resourceTypesCount: 5,
};

// ---------------------------------------------------------------------
// Prontidão dos recursos — agregação real a partir dos itens tipados
// (é exatamente a forma que um endpoint de agregação no backend devolveria:
// só kind + ready + pending, sem cor nem label).
// ---------------------------------------------------------------------
function computeResourceReadiness(): ResourceReadinessEntry[] {
  const projectReady = mockEditProjects.filter((p) => p.isPublished).length;
  const disciplineReady = mockEditDisciplines.filter(
    (d) => !!d.academicResponsibleName,
  ).length;
  const formReady = mockEditForms.filter(
    (f) => f.status === "published",
  ).length;
  const evaluationReady = mockEditEvaluations.filter(
    (e) => e.status === "completed",
  ).length;
  const reportReady = mockEditReports.filter(
    (r) => r.status === "persisted",
  ).length;

  const entries: { kind: ResourceKind; ready: number; total: number }[] = [
    { kind: "project", ready: projectReady, total: mockEditProjects.length },
    {
      kind: "discipline",
      ready: disciplineReady,
      total: mockEditDisciplines.length,
    },
    { kind: "form", ready: formReady, total: mockEditForms.length },
    {
      kind: "evaluation",
      ready: evaluationReady,
      total: mockEditEvaluations.length,
    },
    { kind: "report", ready: reportReady, total: mockEditReports.length },
  ];

  return entries.map((e) => ({
    kind: e.kind,
    ready: e.ready,
    pending: e.total - e.ready,
  }));
}

export const mockResourceReadiness: ResourceReadinessEntry[] =
  computeResourceReadiness();

// ---------------------------------------------------------------------
// Vínculos incompletos — relação entre recursos, não status individual:
// disciplina sem projeto vinculado, projeto sem disciplina, formulário
// nunca anexado a nenhum projeto.
//
// Nota: EditProjectItem não carrega mais disciplineIds/formIds crus (só
// disciplineCount/formCount). O gap de disciplina por projeto usa
// disciplineCount. O gap de formulário perdeu granularidade por item —
// antes apontava qual form específico estava órfão cruzando formIds;
// agora só sinaliza no agregado ("nenhum projeto tem form vinculado").
// Apontar o form órfão específico deveria vir de um endpoint próprio no
// backend (pergunta sobre formulários, não sobre projetos).
// ---------------------------------------------------------------------
function computeLinkageGaps(): LinkageGapItem[] {
  const disciplineGaps = mockEditDisciplines
    .filter((d) => d.projectsCount === 0)
    .map((d) => ({
      id: d.id,
      kind: "discipline" as const,
      name: d.name,
      reason: "Nenhum projeto vinculado",
    }));

  const projectGaps = mockEditProjects
    .filter((p) => !p.disciplineCount || p.disciplineCount === 0)
    .map((p) => ({
      id: p.id,
      kind: "project" as const,
      name: p.name,
      reason: "Sem disciplina vinculada",
    }));

  const hasAnyFormLinked = mockEditProjects.some((p) => (p.formCount ?? 0) > 0);
  const formGaps = hasAnyFormLinked
    ? []
    : mockEditForms.map((f) => ({
        id: f.id,
        kind: "form" as const,
        name: f.title,
        reason: "Não vinculado a nenhum projeto",
      }));

  return [...disciplineGaps, ...projectGaps, ...formGaps];
}

export const mockLinkageGapItems: LinkageGapItem[] = computeLinkageGaps();

// ---------------------------------------------------------------------
// Carga de trabalho da equipe — cruza disciplina (responsável), form
// (criador) e avaliação (avaliador). Não conta membros de grupo de
// projeto (alunos, não equipe organizadora).
// ---------------------------------------------------------------------
function computeTeamWorkload(): TeamWorkloadEntry[] {
  const counts = new Map<string, { avatarUrl?: string; count: number }>();

  const bump = (name: string, avatarUrl?: string) => {
    const existing = counts.get(name);
    if (existing) {
      existing.count += 1;
      if (!existing.avatarUrl && avatarUrl) existing.avatarUrl = avatarUrl;
    } else {
      counts.set(name, { avatarUrl, count: 1 });
    }
  };

  mockEditDisciplines.forEach((d) => {
    if (d.academicResponsibleName)
      bump(d.academicResponsibleName, d.academicResponsibleAvatarUrl);
  });
  mockEditForms.forEach((f) => {
    if (f.createdBy?.name) bump(f.createdBy.name, f.createdBy.avatar);
  });
  mockEditEvaluations.forEach((e) => {
    bump(e.evaluatorName, e.evaluatorAvatarUrl);
  });

  return Array.from(counts.entries())
    .map(([name, v]) => ({
      name,
      avatarUrl: v.avatarUrl,
      resourceCount: v.count,
    }))
    .sort((a, b) => b.resourceCount - a.resourceCount);
}

export const mockTeamWorkload: TeamWorkloadEntry[] = computeTeamWorkload();

// ---------------------------------------------------------------------
// Composição dos recursos por tipo — decompõe o total em quantos de cada
// tipo existem. Derivado direto do tamanho de cada array tipado (não do
// "número de design" em mockResourceStats.totalResources).
// ---------------------------------------------------------------------
function computeResourceComposition(): ResourceCompositionEntry[] {
  return [
    { kind: "project", count: mockEditProjects.length },
    { kind: "discipline", count: mockEditDisciplines.length },
    { kind: "form", count: mockEditForms.length },
    { kind: "evaluation", count: mockEditEvaluations.length },
    { kind: "report", count: mockEditReports.length },
  ];
}

export const mockResourceComposition: ResourceCompositionEntry[] =
  computeResourceComposition();

// ---------------------------------------------------------------------
// Distribuição de status dos projetos — só faz sentido para projetos
// publicados (rascunho não tem "fase" de apresentação/avaliação).
// Agregado por reduce sobre o mock, igual um GROUP BY no backend.
// ---------------------------------------------------------------------
export const mockProjectStatusDistribution: {
  status: ProjectStatus;
  count: number;
}[] = Object.entries(
  mockEditProjects
    .filter((p) => p.isPublished && p.status)
    .reduce<Record<string, number>>((acc, p) => {
      const key = p.status as ProjectStatus;
      acc[key] = (acc[key] ?? 0) + 1;
      return acc;
    }, {}),
).map(([status, count]) => ({ status: status as ProjectStatus, count }));

// ---------------------------------------------------------------------
// Mapeamento para a tabela unificada da Visão Geral
// ---------------------------------------------------------------------
function projectToOverviewItem(p: EditProjectItem): ResourceOverviewItem {
  const disciplinesCount =
    p.disciplineCount ?? p.compactDisciplines?.length ?? 0;
  const leaderFirstName = p.groupMembers[0]?.name.split(" ")[0] ?? "—";

  const statusLabel = !p.isPublished
    ? "Rascunho"
    : p.status
      ? PROJECT_STATUS_LABEL[p.status]
      : "Agendado";
  const statusVariant: ResourceBadgeVariant = !p.isPublished
    ? "neutral"
    : p.status
      ? PROJECT_STATUS_VARIANT[p.status]
      : "neutral";

  return {
    id: p.id,
    kind: "project",
    name: p.name,
    description: p.description ?? undefined,
    avatarUrl: p.avatarUrl,
    typeLabel: "Projeto",
    statusLabel,
    statusVariant,
    infoText: `Equipe ${leaderFirstName} • ${disciplinesCount} disciplina${disciplinesCount === 1 ? "" : "s"}`,
    // ResourceOverviewItem.updatedAt é obrigatório (string, não string | undefined)
    // por decisão deliberada — ver comentário no tipo em resource-overview.types.ts.
    // p.updatedAt e p.createdAt são ambos opcionais em WithAudit, então o
    // fallback precisa de um terceiro valor garantido para fechar em `string`.
    updatedAt: p.updatedAt ?? p.createdAt ?? new Date().toISOString(),
    primaryActionLabel: "Abrir",
  };
}

function disciplineToOverviewItem(d: EditDisciplineItem): ResourceOverviewItem {
  return {
    id: d.id,
    kind: "discipline",
    name: d.name,
    description: d.description,
    avatarUrl: d.avatarUrl,
    typeLabel: "Disciplina",
    infoText: `${d.projectsCount} projetos vinculados${d.academicResponsibleName ? ` • ${d.academicResponsibleName}` : ""}`,
    updatedAt: d.updatedAt ?? d.createdAt ?? new Date().toISOString(),
    primaryActionLabel: "Ver projetos",
  };
}

function formToOverviewItem(f: EditFormItem): ResourceOverviewItem {
  return {
    id: f.id,
    kind: "form",
    name: f.title,
    description: f.description,
    typeLabel: "Form",
    statusLabel:
      f.status === "published"
        ? "Ativo"
        : f.status === "draft"
          ? "Rascunho"
          : "Arquivado",
    statusVariant:
      f.status === "published"
        ? "success"
        : f.status === "draft"
          ? "neutral"
          : "danger",
    infoText: `${f.responsesCount ?? 0} respostas`,
    updatedAt: f.updatedAt ?? new Date().toISOString(),
    primaryActionLabel: f.status === "published" ? "Abrir" : "Editar",
  };
}

function evaluationToOverviewItem(e: EditEvaluationItem): ResourceOverviewItem {
  return {
    id: e.id,
    kind: "evaluation",
    name: e.title,
    description: `Avaliação vinculada ao projeto ${e.projectName}`,
    typeLabel: "Avaliação",
    statusLabel:
      e.status === "completed"
        ? "Completa"
        : e.status === "in_progress"
          ? "Em andamento"
          : "Pendente",
    statusVariant:
      e.status === "completed"
        ? "success"
        : e.status === "in_progress"
          ? "warning"
          : "neutral",
    infoText: `Nota média ${e.finalGrade?.toFixed(1) ?? "—"} • ${e.evaluatorName}`,
    updatedAt: e.updatedAt ?? e.createdAt ?? new Date().toISOString(),
    primaryActionLabel: "Ver detalhes",
  };
}

function reportToOverviewItem(r: EditReportItem): ResourceOverviewItem {
  return {
    id: r.id,
    kind: "report",
    name: r.title,
    description: r.description,
    typeLabel: r.format.toUpperCase(),
    infoText: r.generatedByLabel ?? "Gerado por sistema",
    updatedAt: r.updatedAt ?? r.createdAt ?? new Date().toISOString(),
    primaryActionLabel: "Visualizar",
    secondaryActionLabel: "Baixar",
  };
}

export const mockResourceOverviewItems: ResourceOverviewItem[] = [
  projectToOverviewItem(mockEditProjects[0]),
  disciplineToOverviewItem(mockEditDisciplines[0]),
  formToOverviewItem(mockEditForms[0]),
  evaluationToOverviewItem(mockEditEvaluations[0]),
  reportToOverviewItem(mockEditReports[0]),
  projectToOverviewItem(mockEditProjects[4]),
  disciplineToOverviewItem(mockEditDisciplines[1]),
  formToOverviewItem(mockEditForms[1]),
  reportToOverviewItem(mockEditReports[1]),
];

// ---------------------------------------------------------------------
// Atenção / atividade — usados nos cards laterais da página de Formulários
// ---------------------------------------------------------------------
export const mockFormAttentionItems: ResourceAttentionItem[] = [
  {
    id: "fatt-1",
    title: "Feedback do Participante",
    description: "Rascunho há 3 dias. Finalize para publicar.",
    severity: "warning",
    kind: "form",
  },
  {
    id: "fatt-2",
    title: "Autorização de Menores",
    description: "Rascunho há 5 dias. Revise as informações.",
    severity: "warning",
    kind: "form",
  },
];

export const mockFormActivities: EventActivity[] = [
  {
    id: "factivity-1",
    activityType: "event",
    kind: "form-created",
    scope: "form",
    eventId: EVENT_ID,
    message: "criou o formulário",
    actorName: "Ana Silva",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=9",
    isRead: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    resources: { formId: "form-1" },
    entity: { type: "form", label: "Cadastro de Voluntários" },
  },
  {
    id: "factivity-2",
    activityType: "event",
    kind: "form-updated",
    scope: "form",
    eventId: EVENT_ID,
    message: "editou o formulário",
    actorName: "Carlos Mendes",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=51",
    isRead: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    resources: { formId: "form-3" },
    entity: { type: "form", label: "Feedback do Participante" },
  },
  {
    id: "factivity-3",
    activityType: "event",
    kind: "form-created",
    scope: "form",
    eventId: EVENT_ID,
    message: "publicou o formulário",
    actorName: "Juliana Costa",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=44",
    isRead: true,
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    resources: { formId: "form-1" },
    entity: { type: "form", label: "Inscrição COBRIC 2026" },
  },
  {
    id: "factivity-4",
    activityType: "event",
    kind: "form-attached-to-project",
    scope: "project",
    eventId: EVENT_ID,
    message: "adicionou template em",
    actorName: "Lucas Ferreira",
    actorAvatarUrl: "https://i.pravatar.cc/150?img=13",
    isRead: true,
    createdAt: new Date(Date.now() - 30 * 60 * 60 * 1000).toISOString(),
    resources: { formId: "form-6", projectId: "proj-7" },
    entity: { type: "form", label: "Controle de Acesso" },
  },
];
