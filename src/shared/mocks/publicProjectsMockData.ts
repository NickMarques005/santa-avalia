import {
  PublicProjectItemData,
  PublicProjectRankingItemData,
} from "@/features/projects/types/project.item.types";

// IDs no formato nanoid(8) — devem bater com publicProjectDetailsMockData.ts
export const MOCK_EVENT_OPTIONS = [
  { label: "Feira de Ciências 2024", value: "evt-001" },
  { label: "Hackathon de IA 2024", value: "evt-002" },
  { label: "TCC — Eng. de Software", value: "evt-003" },
  { label: "Mostra Cultural 2023", value: "evt-004" },
  { label: "Olimpíada de Matemática", value: "evt-005" },
] as const;

export const PUBLIC_PROJECTS_RANKING_MOCK: PublicProjectRankingItemData[] = [
  {
    id: "5253255a",
    name: "Sistema de IA para Diagnóstico Médico",
    avatarUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",
    avgGrade: 9.8,
    evaluationsCount: 24,
  },
  {
    id: "6246262b",
    name: "Plataforma de E-learning Gamificada",
    avatarUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600",
    avgGrade: 9.5,
    evaluationsCount: 21,
  },
  {
    id: "9313191c",
    name: "Reconhecimento de Libras em Tempo Real",
    avatarUrl:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600",
    avgGrade: 9.3,
    evaluationsCount: 22,
  },
  {
    id: "3515162d",
    name: "App de Gestão Sustentável",
    avatarUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600",
    avgGrade: 9.2,
    evaluationsCount: 19,
  },
  {
    id: "7181818e",
    name: "Assistente de Código por LLM",
    avatarUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600",
    avgGrade: 9.1,
    evaluationsCount: 20,
  },
  {
    id: "8090909f",
    name: "Sistema de Monitoramento IoT",
    avatarUrl: undefined,
    avgGrade: 8.9,
    evaluationsCount: 18,
  },
  {
    id: "2424242g",
    name: "Gerador de Provas Adaptativas",
    avatarUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600",
    avgGrade: 8.6,
    evaluationsCount: 16,
  },
  {
    id: "1212121h",
    name: "Realidade Aumentada para Educação",
    avatarUrl:
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=600",
    avgGrade: 8.5,
    evaluationsCount: 15,
  },
  {
    id: "4141414i",
    name: "Plataforma de Marketplace Local",
    avatarUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
    avgGrade: 8.0,
    evaluationsCount: 12,
  },
  {
    id: "6161616j",
    name: "Dashboard de Analytics em Tempo Real",
    avatarUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    avgGrade: 7.9,
    evaluationsCount: 11,
  },
];

export const PUBLIC_PROJECTS_MOCK: PublicProjectItemData[] = [
  // ── Feira de Ciências 2024 (evt-001) ─────────────────────────────────────
  {
    id: "5253255a",
    name: "Sistema de IA para Diagnóstico Médico",
    description:
      "Modelo de aprendizado de máquina para triagem de imagens radiológicas com 94% de acurácia.",
    avatarUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600",
    avgGrade: 9.8,
    evaluationsCount: 24,
    eventId: "evt-001",
    eventName: "Feira de Ciências 2024",
    status: "presented",
    createdAt: "2024-11-10T08:00:00Z",
  },
  {
    id: "0202020b",
    name: "Aquaponia Automatizada",
    description:
      "Sistema integrado de cultivo de peixes e plantas com controle de pH e temperatura via IoT.",
    avatarUrl:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600",
    avgGrade: 8.4,
    evaluationsCount: 18,
    eventId: "evt-001",
    eventName: "Feira de Ciências 2024",
    status: "presented",
    createdAt: "2024-11-09T14:00:00Z",
  },
  {
    id: "3030303c",
    name: "Filtro de Água com Grafeno",
    description:
      "Protótipo de filtro de baixo custo para remoção de metais pesados em água potável.",
    avatarUrl: undefined,
    avgGrade: 7.9,
    evaluationsCount: 15,
    eventId: "evt-001",
    eventName: "Feira de Ciências 2024",
    status: "presented",
    createdAt: "2024-11-08T10:00:00Z",
  },
  {
    id: "4040404d",
    name: "Biomonitor de Qualidade do Ar",
    description:
      "Rede de sensores de baixo custo para mapeamento da qualidade do ar em tempo real.",
    avatarUrl:
      "https://images.unsplash.com/photo-1532094349884-543559087264?w=600",
    avgGrade: 8.1,
    evaluationsCount: 16,
    eventId: "evt-001",
    eventName: "Feira de Ciências 2024",
    status: "presented",
    createdAt: "2024-11-08T09:00:00Z",
  },

  // ── Hackathon de IA 2024 (evt-002) ────────────────────────────────────────
  {
    id: "6246262b",
    name: "Plataforma de E-learning Gamificada",
    description:
      "LMS com mecânicas de jogo, trilhas adaptativas e rankings de alunos.",
    avatarUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600",
    avgGrade: 9.5,
    evaluationsCount: 21,
    eventId: "evt-002",
    eventName: "Hackathon de IA 2024",
    status: "presented",
    createdAt: "2024-10-20T12:00:00Z",
  },
  {
    id: "7181818e",
    name: "Assistente de Código por LLM",
    description:
      "Extensão VSCode que sugere refatorações, detecta bugs e documenta código em português.",
    avatarUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600",
    avgGrade: 9.1,
    evaluationsCount: 20,
    eventId: "evt-002",
    eventName: "Hackathon de IA 2024",
    status: "presented",
    createdAt: "2024-10-19T16:00:00Z",
  },
  {
    id: "7070707f",
    name: "Detector de Desinformação",
    description:
      "API que classifica notícias com score de confiabilidade usando NLP multimodal.",
    avatarUrl: undefined,
    avgGrade: 8.8,
    evaluationsCount: 17,
    eventId: "evt-002",
    eventName: "Hackathon de IA 2024",
    status: "presented",
    createdAt: "2024-10-19T10:00:00Z",
  },
  {
    id: "2424242g",
    name: "Gerador de Provas Adaptativas",
    description:
      "Sistema que cria avaliações personalizadas com base no histórico de desempenho do aluno.",
    avatarUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600",
    avgGrade: 8.6,
    evaluationsCount: 16,
    eventId: "evt-002",
    eventName: "Hackathon de IA 2024",
    status: "presented",
    createdAt: "2024-10-18T14:00:00Z",
  },
  {
    id: "9313191c",
    name: "Reconhecimento de Libras em Tempo Real",
    description:
      "Modelo de visão computacional que traduz gestos de Libras para texto com 88% de precisão.",
    avatarUrl:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600",
    avgGrade: 9.3,
    evaluationsCount: 22,
    eventId: "evt-002",
    eventName: "Hackathon de IA 2024",
    status: "presented",
    createdAt: "2024-10-18T09:00:00Z",
  },

  // ── TCC — Eng. de Software (evt-003) ─────────────────────────────────────
  {
    id: "3515162d",
    name: "App de Gestão Sustentável",
    description:
      "Plataforma mobile que gamifica hábitos sustentáveis e conecta empresas a ONGs locais.",
    avatarUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600",
    avgGrade: 9.2,
    evaluationsCount: 19,
    eventId: "evt-003",
    eventName: "TCC — Eng. de Software",
    status: "presented",
    createdAt: "2024-12-05T10:00:00Z",
  },
  {
    id: "8090909f",
    name: "Sistema de Monitoramento IoT",
    description:
      "Dashboard para gerenciar sensores industriais com alertas preditivos via MQTT.",
    avatarUrl: undefined,
    avgGrade: 8.9,
    evaluationsCount: 18,
    eventId: "evt-003",
    eventName: "TCC — Eng. de Software",
    status: "presented",
    createdAt: "2024-12-04T14:00:00Z",
  },
  {
    id: "1111111h",
    name: "Blockchain para Cadeia de Suprimentos",
    description:
      "Rastreabilidade de produtos agrícolas da fazenda ao consumidor via contratos inteligentes.",
    avatarUrl: undefined,
    avgGrade: 8.7,
    evaluationsCount: 16,
    eventId: "evt-003",
    eventName: "TCC — Eng. de Software",
    status: "presented",
    createdAt: "2024-12-03T11:00:00Z",
  },
  {
    id: "1313131i",
    name: "Micro-serviços com Orquestração K8s",
    description:
      "Arquitetura de referência para deploy de aplicações financeiras com tolerância a falhas.",
    avatarUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600",
    avgGrade: 8.5,
    evaluationsCount: 14,
    eventId: "evt-003",
    eventName: "TCC — Eng. de Software",
    status: "presented",
    createdAt: "2024-12-02T09:00:00Z",
  },
  {
    id: "1414141j",
    name: "Framework de Testes E2E para React",
    description:
      "Biblioteca open-source que simplifica testes de integração em SPAs com auto-mock de APIs.",
    avatarUrl:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=600",
    avgGrade: 8.2,
    evaluationsCount: 13,
    eventId: "evt-003",
    eventName: "TCC — Eng. de Software",
    status: "presented",
    createdAt: "2024-12-01T15:00:00Z",
  },

  // ── Mostra Cultural 2023 (evt-004) ────────────────────────────────────────
  {
    id: "1212121h",
    name: "Realidade Aumentada para Educação",
    description:
      "App AR que sobrepõe conteúdo histórico interativo em monumentos da cidade.",
    avatarUrl:
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=600",
    avgGrade: 8.5,
    evaluationsCount: 15,
    eventId: "evt-004",
    eventName: "Mostra Cultural 2023",
    status: "presented",
    createdAt: "2023-11-18T10:00:00Z",
  },
  {
    id: "1616161k",
    name: "Arquivo Digital de Folclore Brasileiro",
    description:
      "Plataforma de catalogação e preservação de manifestações culturais com mapa interativo.",
    avatarUrl:
      "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=600",
    avgGrade: 8.0,
    evaluationsCount: 12,
    eventId: "evt-004",
    eventName: "Mostra Cultural 2023",
    status: "presented",
    createdAt: "2023-11-17T09:00:00Z",
  },
  {
    id: "1717171l",
    name: "Jogo de RPG com Mitologia Tupi",
    description:
      "Narrativa interativa ambientada na cosmologia indígena brasileira com arte procedural.",
    avatarUrl:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600",
    avgGrade: 7.8,
    evaluationsCount: 11,
    eventId: "evt-004",
    eventName: "Mostra Cultural 2023",
    status: "presented",
    createdAt: "2023-11-16T14:00:00Z",
  },

  // ── Olimpíada de Matemática (evt-005) ─────────────────────────────────────
  {
    id: "5151515m",
    name: "Visualizador de Grafos em Tempo Real",
    description:
      "Ferramenta interativa para explorar algoritmos de grafos com animações passo a passo.",
    avatarUrl:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600",
    avgGrade: 9.0,
    evaluationsCount: 20,
    eventId: "evt-005",
    eventName: "Olimpíada de Matemática",
    status: "presented",
    createdAt: "2024-09-14T10:00:00Z",
  },
  {
    id: "1919191n",
    name: "Calculadora de Topologia Algébrica",
    description:
      "Implementação de grupos fundamentais e homologia simplicial com visualização 3D.",
    avatarUrl: undefined,
    avgGrade: 8.8,
    evaluationsCount: 17,
    eventId: "evt-005",
    eventName: "Olimpíada de Matemática",
    status: "presented",
    createdAt: "2024-09-13T09:00:00Z",
  },
  {
    id: "2020202o",
    name: "Simulador de Equações Diferenciais",
    description:
      "Ambiente web para simulação e visualização de sistemas dinâmicos não-lineares.",
    avatarUrl:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600",
    avgGrade: 8.6,
    evaluationsCount: 15,
    eventId: "evt-005",
    eventName: "Olimpíada de Matemática",
    status: "presented",
    createdAt: "2024-09-12T14:00:00Z",
  },
  {
    id: "2121212p",
    name: "App de Finanças Pessoais",
    description:
      "Aplicativo com análise preditiva de gastos, metas financeiras e integração Open Finance.",
    avatarUrl: undefined,
    avgGrade: 8.3,
    evaluationsCount: 14,
    eventId: "evt-005",
    eventName: "Olimpíada de Matemática",
    status: "presented",
    createdAt: "2024-09-11T11:00:00Z",
  },
  {
    id: "2222222q",
    name: "Sistema de Agendamento Inteligente",
    description:
      "Algoritmo genético para otimização de cronogramas acadêmicos com restrições múltiplas.",
    avatarUrl:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=600",
    avgGrade: 8.1,
    evaluationsCount: 13,
    eventId: "evt-005",
    eventName: "Olimpíada de Matemática",
    status: "presented",
    createdAt: "2024-09-10T16:00:00Z",
  },
  {
    id: "4141414i",
    name: "Plataforma de Marketplace Local",
    description:
      "Rede de comércio hiperlocal com geolocalização, reputação e pagamento integrado.",
    avatarUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600",
    avgGrade: 8.0,
    evaluationsCount: 12,
    eventId: "evt-005",
    eventName: "Olimpíada de Matemática",
    status: "presented",
    createdAt: "2024-09-09T10:00:00Z",
  },
  {
    id: "6161616j",
    name: "Dashboard de Analytics em Tempo Real",
    description:
      "Painel de BI com streaming de eventos via WebSocket e gráficos interativos D3.",
    avatarUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
    avgGrade: 7.9,
    evaluationsCount: 11,
    eventId: "evt-005",
    eventName: "Olimpíada de Matemática",
    status: "presented",
    createdAt: "2024-09-08T09:00:00Z",
  },
];

export const PUBLIC_PROJECTS_RECENT_MOCK = [...PUBLIC_PROJECTS_MOCK]
  .sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""))
  .slice(0, 8);

export const getPublicProjectsMock = (limit?: number) =>
  typeof limit === "number"
    ? PUBLIC_PROJECTS_MOCK.slice(0, limit)
    : PUBLIC_PROJECTS_MOCK;
