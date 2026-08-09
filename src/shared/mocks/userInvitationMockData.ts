import {
  RequestData,
  RequestStats,
} from "../../features/request/types/request.types";

// Data de referência: 19/05/2026
const NOW = new Date("2026-05-19T12:00:00");

const mockAdmin: RequestData["reviewedBy"] = {
  id: "adm-001",
  name: "Prof. Ricardo Almeida",
  avatar: undefined,
  role: "administrador",
  username: "r.almeida",
};

const mockManager: RequestData["reviewedBy"] = {
  id: "usr-050",
  name: "Dra. Patrícia Gomes",
  avatar: undefined,
  role: "gerente",
  username: "p.gomes",
};

// Simula o que o backend faria: marca isExpired quando pending e expiresAt já passou
const withExpiry = (req: RequestData): RequestData => ({
  ...req,
  isExpired:
    req.status === "pending" &&
    req.expiresAt !== undefined &&
    req.expiresAt < NOW,
});

const raw: RequestData[] = [
  // ─── Pendentes expirados (expiresAt < 19/05/2026) ───────────────────────────
  {
    id: "inv-001",
    type: "account_validation",
    status: "pending",
    priority: "urgent",
    requester: {
      id: "usr-101",
      name: "Maria Silva",
      email: "maria.silva@unifesp.br",
    },
    title: "Validação de Conta — Avaliadora Convidada",
    message:
      "Fui convidada para avaliar trabalhos do Simpósio de Iniciação Científica 2024 e preciso de acesso à plataforma para visualizar as submissões atribuídas.",
    createdAt: new Date("2024-11-05T10:30:00"),
    expiresAt: new Date("2024-11-07T10:30:00"),
  },
  {
    id: "inv-003",
    type: "account_validation",
    status: "pending",
    priority: "urgent",
    requester: {
      id: "usr-103",
      name: "Ana Costa",
      email: "ana.costa@unicamp.br",
    },
    title: "Validação Urgente — Avaliadora do Congresso",
    message:
      "Preciso de acesso imediato para iniciar a avaliação dos artigos do Congresso Nacional de Pesquisa Acadêmica. O prazo de avaliação encerrou em 48 horas.",
    createdAt: new Date("2024-11-06T08:00:00"),
    expiresAt: new Date("2024-11-07T08:00:00"),
  },
  {
    id: "inv-007",
    type: "account_validation",
    status: "pending",
    priority: "high",
    requester: {
      id: "usr-107",
      name: "Luciana Rodrigues",
      email: "luciana.rodrigues@puc.br",
    },
    title: "Validação de Conta — Nova Avaliadora",
    message:
      "Recebi convite para avaliar submissões da área de Biotecnologia no próximo simpósio e preciso ativar minha conta para acessar os materiais.",
    createdAt: new Date("2024-10-31T13:30:00"),
    expiresAt: new Date("2024-11-14T13:30:00"),
  },
  {
    id: "inv-012",
    type: "account_validation",
    status: "pending",
    priority: "high",
    requester: {
      id: "usr-112",
      name: "Diego Martins",
      email: "diego.martins@ufrgs.br",
    },
    title: "Reativação de Conta — Avaliador Recorrente",
    message:
      "Participei como avaliador nas edições de 2022 e 2023. Minha conta foi desativada por inatividade e preciso de reativação para a edição 2024.",
    createdAt: new Date("2024-11-04T09:15:00"),
    expiresAt: new Date("2024-11-11T09:15:00"),
  },

  // ─── Pendentes ativos (expiresAt > 19/05/2026 ou sem expiresAt) ─────────────
  {
    id: "inv-002",
    type: "role_change_request",
    status: "pending",
    priority: "high",
    requester: {
      id: "usr-102",
      name: "João Santos",
      email: "joao.santos@usp.br",
      currentRole: "Avaliador",
    },
    title: "Promoção para Gerente de Evento",
    message:
      "Solicito elevação de cargo para Gerente do evento 'Semana Acadêmica de Engenharia 2026', onde serei responsável pela coordenação das sessões de apresentação.",
    requestedRole: "Gerente",
    createdAt: new Date("2026-05-10T14:15:00"),
    expiresAt: new Date("2026-06-10T14:15:00"),
  },
  {
    id: "inv-004",
    type: "event_access_request",
    status: "pending",
    priority: "medium",
    requester: {
      id: "usr-104",
      name: "Carlos Oliveira",
      email: "carlos.oliveira@ufrj.br",
      currentRole: "Avaliador",
    },
    title: "Acesso ao Simpósio de Ciências Exatas 2026",
    message:
      "Gostaria de participar do Simpósio de Ciências Exatas como avaliador convidado, contribuindo com minha especialização em Física Computacional.",
    eventId: "evt-201",
    eventTitle: "Simpósio de Ciências Exatas 2026",
    createdAt: new Date("2026-05-15T16:45:00"),
  },
  {
    id: "inv-005",
    type: "project_evaluation_request",
    status: "pending",
    priority: "low",
    requester: {
      id: "usr-105",
      name: "Beatriz Lima",
      email: "beatriz.lima@ufmg.br",
      currentRole: "Avaliador",
    },
    title: "Avaliação do Projeto — Impacto de Microplásticos",
    message:
      "Já estou no evento e gostaria de ser designada para avaliar este projeto, pois minha pesquisa de doutorado é diretamente relacionada ao tema.",
    eventId: "evt-202",
    eventTitle: "Semana de Ciências Ambientais 2026",
    projectId: "prj-301",
    projectTitle: "Impacto de Microplásticos em Ecossistemas Aquáticos",
    formId: "frm-401",
    formTitle: "Formulário de Avaliação — Pesquisa Ambiental",
    createdAt: new Date("2026-05-17T11:20:00"),
    expiresAt: new Date("2026-06-17T11:20:00"),
  },
  {
    id: "inv-008",
    type: "event_access_request",
    status: "pending",
    priority: "medium",
    requester: {
      id: "usr-108",
      name: "Rafael Alves",
      email: "rafael.alves@ufba.br",
      currentRole: "Avaliador",
    },
    title: "Acesso ao Congresso de Saúde Coletiva",
    message:
      "Tenho interesse em participar do Congresso de Saúde Coletiva como avaliador. Possuo produção científica ativa na área e experiência em revisão por pares.",
    eventId: "evt-203",
    eventTitle: "Congresso de Saúde Coletiva 2026",
    createdAt: new Date("2026-05-18T15:10:00"),
  },
  {
    id: "inv-010",
    type: "role_change_request",
    status: "pending",
    priority: "high",
    requester: {
      id: "usr-110",
      name: "Thiago Nascimento",
      email: "thiago.nascimento@ufc.br",
      currentRole: "Avaliador",
    },
    title: "Solicitação de Cargo de Gerente — Workshop de IA",
    message:
      "Fui designado pela reitoria para coordenar o Workshop de Inteligência Artificial e preciso do cargo de Gerente para configurar as trilhas de submissão.",
    requestedRole: "Gerente",
    createdAt: new Date("2026-05-12T10:00:00"),
    expiresAt: new Date("2026-07-01T10:00:00"),
  },
  {
    id: "inv-011",
    type: "project_evaluation_request",
    status: "pending",
    priority: "medium",
    requester: {
      id: "usr-111",
      name: "Camila Souza",
      email: "camila.souza@ufsc.br",
      currentRole: "Gerente",
    },
    title: "Avaliação do Projeto — Compilador para Linguagens Funcionais",
    message:
      "Além das minhas atribuições como Gerente, gostaria de contribuir como avaliadora neste projeto, pois tenho publicações na área de compiladores.",
    eventId: "evt-205",
    eventTitle: "Semana de Engenharia de Software 2026",
    projectId: "prj-303",
    projectTitle: "Compilador Otimizador para Linguagens Funcionais",
    formId: "frm-403",
    formTitle: "Formulário de Avaliação Técnica",
    createdAt: new Date("2026-05-19T08:30:00"),
    expiresAt: new Date("2026-06-30T08:30:00"),
  },
  {
    id: "inv-014",
    type: "account_validation",
    status: "pending",
    priority: "urgent",
    requester: {
      id: "usr-114",
      name: "Renata Borges",
      email: "renata.borges@ufpa.br",
    },
    title: "Validação de Conta — Avaliadora Convidada 2026",
    message:
      "Fui indicada pela coordenação para avaliar projetos na área de Educação Inclusiva. Preciso ativar minha conta antes do início das apresentações.",
    createdAt: new Date("2026-05-16T09:00:00"),
    expiresAt: new Date("2026-05-25T09:00:00"),
  },
  {
    id: "inv-015",
    type: "role_change_request",
    status: "pending",
    priority: "medium",
    requester: {
      id: "usr-115",
      name: "Fábio Carvalho",
      email: "fabio.carvalho@ufv.br",
      currentRole: "Avaliador",
    },
    title: "Elevação para Gerente — Jornada de Pesquisa",
    message:
      "Preciso do cargo de Gerente para configurar os formulários da Jornada de Pesquisa em Ciências Agrárias, evento que coordeno institucionalmente.",
    requestedRole: "Gerente",
    createdAt: new Date("2026-05-14T13:00:00"),
    expiresAt: new Date("2026-06-14T13:00:00"),
  },

  // ─── Respondidos (approved / rejected) ──────────────────────────────────────
  {
    id: "inv-006",
    type: "role_change_request",
    status: "approved",
    priority: "high",
    requester: {
      id: "usr-106",
      name: "Pedro Ferreira",
      email: "pedro.ferreira@unesp.br",
      currentRole: "Avaliador",
    },
    title: "Promoção para Gerente — Feira de Inovação",
    message:
      "Solicito cargo de Gerente para coordenar a Feira de Inovação Tecnológica 2024, evento que organizei nas duas últimas edições como voluntário.",
    requestedRole: "Gerente",
    createdAt: new Date("2024-11-01T09:00:00"),
    reviewedAt: new Date("2024-11-03T11:00:00"),
    reviewedById: mockAdmin?.id,
    reviewedBy: mockAdmin,
  },
  {
    id: "inv-009",
    type: "project_evaluation_request",
    status: "rejected",
    priority: "low",
    requester: {
      id: "usr-109",
      name: "Fernanda Mendes",
      email: "fernanda.mendes@ufpr.br",
      currentRole: "Avaliador",
    },
    title: "Avaliação do Projeto — Sistema de Triagem Hospitalar",
    message:
      "Gostaria de ser designada para avaliar este projeto pois tenho experiência clínica diretamente relacionada ao tema proposto.",
    eventId: "evt-204",
    eventTitle: "Semana de Saúde Digital 2024",
    projectId: "prj-302",
    projectTitle: "Sistema Inteligente de Triagem Hospitalar",
    formId: "frm-402",
    formTitle: "Formulário de Avaliação — Saúde Digital",
    createdAt: new Date("2024-10-29T17:45:00"),
    reviewedAt: new Date("2024-10-31T09:00:00"),
    reviewedById: mockManager?.id,
    reviewedBy: mockManager,
    rejectionReason:
      "O projeto já atingiu o número máximo de avaliadores designados para este formulário.",
  },
  {
    id: "inv-013",
    type: "event_access_request",
    status: "approved",
    priority: "medium",
    requester: {
      id: "usr-113",
      name: "Isabela Nunes",
      email: "isabela.nunes@unifei.br",
      currentRole: "Avaliador",
    },
    title: "Acesso à Feira de Inovação em Computação 2024",
    message:
      "Tenho interesse em participar da feira como avaliadora externa. Atuo na área de computação aplicada e posso contribuir com avaliações técnicas.",
    eventId: "evt-206",
    eventTitle: "Feira de Inovação em Computação 2024",
    createdAt: new Date("2024-10-20T10:00:00"),
    reviewedAt: new Date("2024-10-22T14:30:00"),
    reviewedById: mockAdmin?.id,
    reviewedBy: mockAdmin,
  },
];

export const mockUserInvitations: RequestData[] = raw.map(withExpiry);

export const mockInvitationStats: RequestStats = {
  total: mockUserInvitations.length,
  pending: mockUserInvitations.filter(
    (inv) => inv.status === "pending" && !inv.isExpired,
  ).length,
  approved: mockUserInvitations.filter((inv) => inv.status === "approved")
    .length,
  rejected: mockUserInvitations.filter((inv) => inv.status === "rejected")
    .length,
  urgent: mockUserInvitations.filter((inv) => inv.priority === "urgent").length,
};
