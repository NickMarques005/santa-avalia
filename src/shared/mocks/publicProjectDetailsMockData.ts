import { PublicProjectDetails } from "@/features/projects/types/public-project.types";
import { buildSlug } from "@/shared/utils/string/slugHandler";

const delay = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));

// IDs devem bater exatamente com publicProjectsMockData.ts
// Lookup: slug.split("-").at(-1) === project.id
export const PUBLIC_PROJECT_DETAILS_MOCK: PublicProjectDetails[] = [
  {
    // ─── Projeto 1 ────────────────────────────────────────────────────────────
    // Cenário: todas as avaliações concluídas (notas altas, evento encerrado)
    id: "5253255a",
    name: "Sistema de IA para Diagnóstico Médico",
    description:
      "Modelo de aprendizado de máquina para triagem de imagens radiológicas com 94% de acurácia.",
    longDescription:
      "Este projeto desenvolve um sistema de inteligência artificial capaz de analisar imagens radiológicas e auxiliar médicos na triagem e diagnóstico de patologias pulmonares.\n\nUtilizando redes neurais convolucionais (CNN) treinadas em um dataset de 120.000 imagens anotadas por radiologistas, o modelo alcança 94% de acurácia na identificação de pneumonia, nódulos pulmonares e pneumotórax.\n\nA interface web permite upload de imagens DICOM, exibe o mapa de ativação grad-CAM para explicabilidade e gera um relatório estruturado em PDF.",
    avatarUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
    avgGrade: 9.8,
    evaluationsCount: 3,
    eventId: "evt-001",
    eventName: "Feira de Ciências 2024",
    eventAvatarUrl:
      "https://images.unsplash.com/photo-1532094349884-543559087264?w=400",
    status: "presented",
    createdAt: "2024-11-10T08:00:00Z",
    updatedAt: "2024-11-10T18:00:00Z",
    groupMembers: [
      {
        id: "u-001",
        name: "Ana Lima",
        email: "ana.lima@uni.edu.br",
        ra: "2021001",
        avatar: "https://i.pravatar.cc/150?img=47",
        isLeader: true,
      },
      {
        id: "u-002",
        name: "Bruno Carvalho",
        email: "bruno.c@uni.edu.br",
        ra: "2021045",
        avatar: "https://i.pravatar.cc/150?img=12",
        isLeader: false,
      },
      {
        id: "u-003",
        name: "Carla Mendes",
        email: "carla.m@uni.edu.br",
        ra: "2021078",
        avatar: null,
        isLeader: false,
      },
    ],
    disciplines: [
      {
        id: "disc-001",
        name: "Inteligência Artificial",
        avatarUrl:
          "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=200",
        description: "Fundamentos e aplicações de IA",
      },
      {
        id: "disc-002",
        name: "Visão Computacional",
        avatarUrl:
          "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=200",
        description: "Processamento de imagens digitais",
      },
      {
        id: "disc-003",
        name: "Ciência de Dados",
        avatarUrl:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200",
        description: "Análise e visualização de dados",
      },
      {
        id: "disc-004",
        name: "Sistemas Embarcados",
        avatarUrl:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200",
        description: "Hardware e software integrados",
      },
      {
        id: "disc-005",
        name: "Redes Neurais",
        avatarUrl:
          "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=200",
        description: "Deep learning e arquiteturas neurais",
      },
      {
        id: "disc-006",
        name: "Saúde Digital",
        avatarUrl:
          "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200",
        description: "Tecnologia aplicada à saúde",
      },
    ],
    evaluationIds: ["eval-001", "eval-002", "eval-003"],
    evaluations: [
      {
        id: "eval-001",
        status: "completed",
        evaluatorName: "Prof. Dr. Ricardo Souza",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=33",
        finalGrade: 9.8,
        generalFeedback:
          "Projeto excepcional com aplicação real e metodologia rigorosa. A acurácia alcançada é impressionante para um trabalho de graduação.",
        submittedAt: "2024-11-10T15:30:00Z",
        formSnapshotUrl: null,
      },
      {
        id: "eval-002",
        status: "completed",
        evaluatorName: "Profa. Dra. Mariana Costa",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=44",
        finalGrade: 9.9,
        generalFeedback:
          "Excelente trabalho. A explicabilidade via grad-CAM demonstra maturidade técnica. Recomendo para publicação.",
        submittedAt: "2024-11-10T16:00:00Z",
        formSnapshotUrl: null,
      },
      {
        id: "eval-003",
        status: "completed",
        evaluatorName: "Prof. Carlos Neto",
        evaluatorAvatar: null,
        finalGrade: 9.7,
        generalFeedback:
          "Ótima apresentação e domínio técnico. A validação clínica é um diferencial importante.",
        submittedAt: "2024-11-10T17:00:00Z",
        formSnapshotUrl: null,
      },
    ],
  },
  {
    // ─── Projeto 2 ────────────────────────────────────────────────────────────
    // Cenário: mistura — 1 avaliado, 1 pendente, 1 não compareceu
    // (evento em andamento, banca parcialmente concluída)
    id: "6246262b",
    name: "Plataforma de E-learning Gamificada",
    description:
      "LMS com mecânicas de jogo, trilhas adaptativas e rankings de alunos.",
    longDescription:
      "Plataforma de aprendizado online que integra mecânicas de gamificação para aumentar o engajamento dos estudantes.\n\nO sistema oferece trilhas de aprendizagem adaptativas baseadas no desempenho do aluno, sistema de conquistas e badges, ranking gamificado e missões em grupo. O backend foi desenvolvido em Node.js com banco de dados MongoDB e o frontend em React com animações em Framer Motion.\n\nTestes com 200 alunos mostraram aumento de 47% no tempo de estudo e 32% na taxa de conclusão de módulos comparado a plataformas tradicionais.",
    avatarUrl:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800",
    avgGrade: 9.5,
    evaluationsCount: 3,
    eventId: "evt-002",
    eventName: "Hackathon de IA 2024",
    eventAvatarUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400",
    status: "not_presented",
    createdAt: "2024-10-20T12:00:00Z",
    updatedAt: "2024-10-20T20:00:00Z",
    groupMembers: [
      {
        id: "u-010",
        name: "Felipe Rocha",
        email: "felipe.r@uni.edu.br",
        ra: "2020088",
        avatar: "https://i.pravatar.cc/150?img=15",
        isLeader: true,
      },
      {
        id: "u-011",
        name: "Gabriela Santos",
        email: "gabi.s@uni.edu.br",
        ra: "2020112",
        avatar: "https://i.pravatar.cc/150?img=56",
        isLeader: false,
      },
    ],
    disciplines: [
      {
        id: "disc-010",
        name: "Engenharia de Software",
        avatarUrl:
          "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=200",
        description: "Processos e metodologias de desenvolvimento",
      },
      {
        id: "disc-011",
        name: "UX/UI Design",
        avatarUrl:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200",
        description: "Design centrado no usuário",
      },
      {
        id: "disc-012",
        name: "Banco de Dados",
        avatarUrl:
          "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=200",
        description: "Modelagem e persistência de dados",
      },
    ],
    evaluationIds: ["eval-010", "eval-011", "eval-012"],
    evaluations: [
      {
        id: "eval-010",
        status: "completed",
        evaluatorName: "Prof. André Martins",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=22",
        finalGrade: 9.6,
        generalFeedback:
          "Solução criativa e bem executada. Os dados de engajamento apresentados são convincentes.",
        submittedAt: "2024-10-20T18:00:00Z",
        formSnapshotUrl: null,
      },
      {
        // Avaliador que ainda não enviou a avaliação
        id: "eval-011",
        status: "not_evaluated",
        evaluatorName: "Profa. Lúcia Ferreira",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=37",
        finalGrade: null,
        generalFeedback: null,
        submittedAt: null,
        formSnapshotUrl: null,
      },
      {
        // Avaliador marcou como não compareceu (ex: grupo ausente em outra sessão)
        id: "eval-012",
        status: "no_show",
        evaluatorName: "Prof. Dr. Henrique Borges",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=60",
        finalGrade: null,
        generalFeedback: null,
        submittedAt: "2024-10-20T14:00:00Z",
        formSnapshotUrl: null,
      },
    ],
  },
  {
    // ─── Projeto 3 ────────────────────────────────────────────────────────────
    // Cenário: 1 avaliado com nota média, 2 pendentes
    // (evento ainda em curso, avaliações em aberto)
    id: "3515162d",
    name: "App de Gestão Sustentável",
    description:
      "Plataforma mobile que gamifica hábitos sustentáveis e conecta empresas a ONGs locais.",
    longDescription:
      "Aplicativo mobile desenvolvido em React Native que incentiva práticas sustentáveis por meio de gamificação.\n\nO app permite que usuários registrem ações sustentáveis (reciclagem, transporte alternativo, economia de energia), acumulem pontos e troquem por benefícios em empresas parceiras. Um módulo de marketplace conecta ONGs locais a doadores e voluntários.\n\nLançado como MVP, o app conta com 1.200 usuários cadastrados e 45 empresas parceiras na cidade, tendo evitado o descarte incorreto de 2,3 toneladas de resíduos recicláveis no período de testes.",
    avatarUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800",
    avgGrade: 9.2,
    evaluationsCount: 3,
    eventId: "evt-003",
    eventName: "TCC — Eng. de Software",
    eventAvatarUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400",
    status: "presented",
    createdAt: "2024-12-05T10:00:00Z",
    updatedAt: "2024-12-05T16:00:00Z",
    groupMembers: [
      {
        id: "u-020",
        name: "Isabela Nunes",
        email: "isa.nunes@uni.edu.br",
        ra: "2019055",
        avatar: "https://i.pravatar.cc/150?img=49",
        isLeader: true,
      },
      {
        id: "u-021",
        name: "João Paulo Alves",
        email: "jp.alves@uni.edu.br",
        ra: "2019067",
        avatar: "https://i.pravatar.cc/150?img=8",
        isLeader: false,
      },
      {
        id: "u-022",
        name: "Larissa Campos",
        email: "larissa.c@uni.edu.br",
        ra: "2019089",
        avatar: null,
        isLeader: false,
      },
      {
        id: "u-023",
        name: "Mateus Oliveira",
        email: "mateus.o@uni.edu.br",
        ra: "2019102",
        avatar: "https://i.pravatar.cc/150?img=17",
        isLeader: false,
      },
    ],
    disciplines: [
      {
        id: "disc-020",
        name: "Desenvolvimento Mobile",
        avatarUrl:
          "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200",
        description: "Apps iOS e Android",
      },
      {
        id: "disc-021",
        name: "Sustentabilidade",
        avatarUrl:
          "https://images.unsplash.com/photo-1542601906897-c7cb5a0cad3d?w=200",
        description: "Tecnologia e meio ambiente",
      },
    ],
    evaluationIds: ["eval-020", "eval-021", "eval-022"],
    evaluations: [
      {
        id: "eval-020",
        status: "completed",
        evaluatorName: "Prof. Sérgio Lima",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=25",
        finalGrade: 9.2,
        generalFeedback:
          "Impacto social claro e métricas reais de uso. A parceria com empresas locais demonstra viabilidade de negócio.",
        submittedAt: "2024-12-05T14:00:00Z",
        formSnapshotUrl: null,
      },
      {
        id: "eval-021",
        status: "not_evaluated",
        evaluatorName: "Profa. Dra. Fátima Rezende",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=41",
        finalGrade: null,
        generalFeedback: null,
        submittedAt: null,
        formSnapshotUrl: null,
      },
      {
        id: "eval-022",
        status: "not_evaluated",
        evaluatorName: "Prof. Gustavo Pimentel",
        evaluatorAvatar: null,
        finalGrade: null,
        generalFeedback: null,
        submittedAt: null,
        formSnapshotUrl: null,
      },
    ],
  },
  {
    // ─── Projeto 4 ────────────────────────────────────────────────────────────
    // Cenário: 2 avaliados com notas diferentes + 1 não compareceu
    // (demonstra a faixa de cores: verde ≥9, amarelo ≥7)
    id: "9313191c",
    name: "Reconhecimento de Libras em Tempo Real",
    description:
      "Modelo de visão computacional que traduz gestos de Libras para texto com 88% de precisão.",
    longDescription:
      "Projeto de visão computacional que utiliza MediaPipe e TensorFlow.js para traduzir gestos da Língua Brasileira de Sinais (Libras) para texto em tempo real, diretamente no navegador.\n\nO modelo foi treinado com um dataset de 15.000 amostras de gestos gravados por usuários surdos e intérpretes certificados, alcançando 88% de precisão no conjunto de teste. A aplicação funciona offline e é acessível via dispositivos móveis.\n\nO projeto foi reconhecido pelo MEC como iniciativa de tecnologia assistiva e está em processo de parceria com escolas de inclusão.",
    avatarUrl:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800",
    avgGrade: 9.3,
    evaluationsCount: 3,
    eventId: "evt-002",
    eventName: "Hackathon de IA 2024",
    eventAvatarUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400",
    status: "presented",
    createdAt: "2024-10-18T09:00:00Z",
    updatedAt: "2024-10-18T18:00:00Z",
    groupMembers: [
      {
        id: "u-030",
        name: "Rafael Duarte",
        email: "rafael.d@uni.edu.br",
        ra: "2020200",
        avatar: "https://i.pravatar.cc/150?img=7",
        isLeader: true,
      },
      {
        id: "u-031",
        name: "Priscila Gomes",
        email: "pri.g@uni.edu.br",
        ra: "2020215",
        avatar: "https://i.pravatar.cc/150?img=48",
        isLeader: false,
      },
      {
        id: "u-032",
        name: "Samuel Freitas",
        email: "sam.f@uni.edu.br",
        ra: "2020230",
        avatar: "https://i.pravatar.cc/150?img=23",
        isLeader: false,
      },
    ],
    disciplines: [
      {
        id: "disc-030",
        name: "Visão Computacional",
        avatarUrl:
          "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=200",
        description: "Processamento de imagens e vídeos",
      },
      {
        id: "disc-031",
        name: "Acessibilidade Digital",
        avatarUrl:
          "https://images.unsplash.com/photo-1573497491765-dccce02b29df?w=200",
        description: "Tecnologia para inclusão",
      },
      {
        id: "disc-032",
        name: "Machine Learning",
        avatarUrl:
          "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=200",
        description: "Aprendizado de máquina aplicado",
      },
    ],
    evaluationIds: ["eval-030", "eval-031", "eval-032"],
    evaluations: [
      {
        id: "eval-030",
        status: "completed",
        evaluatorName: "Profa. Dra. Renata Fonseca",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=39",
        finalGrade: 9.4,
        generalFeedback:
          "Projeto com impacto social imenso. A precisão de 88% é excelente considerando a diversidade de usuários.",
        submittedAt: "2024-10-18T15:00:00Z",
        formSnapshotUrl: null,
      },
      {
        // Nota na faixa amarela (≥7 e <9) — exercita a pill âmbar
        id: "eval-031",
        status: "completed",
        evaluatorName: "Prof. Dr. Alexandre Cruz",
        evaluatorAvatar: "https://i.pravatar.cc/150?img=20",
        finalGrade: 7.8,
        generalFeedback:
          "Boa iniciativa, porém a cobertura do vocabulário de Libras ainda é limitada. Recomendo expandir o dataset nas próximas versões.",
        submittedAt: "2024-10-18T16:30:00Z",
        formSnapshotUrl: null,
      },
      {
        // Avaliador que registrou ausência do grupo na sua sessão
        id: "eval-032",
        status: "no_show",
        evaluatorName: "Prof. Márcio Tavares",
        evaluatorAvatar: null,
        finalGrade: null,
        generalFeedback: null,
        submittedAt: "2024-10-18T11:00:00Z",
        formSnapshotUrl: null,
      },
    ],
  },
];

/**
 * Fetch por ID público — usado com a rota /:id/:slug.
 * O provider extrai params.id do React Router e passa direto aqui.
 * Substituir por: GET /api/projects/public/:id
 */
export async function mockFetchPublicProjectById(
  id: string,
): Promise<PublicProjectDetails> {
  await delay(600);

  const found = PUBLIC_PROJECT_DETAILS_MOCK.find((p) => p.id === id);

  if (!found) {
    throw new Error(`Projeto com ID "${id}" não encontrado.`);
  }

  return found;
}

/** Monta o slug decorativo de um projeto para uso em links. */
export function getProjectSlug(
  project: Pick<PublicProjectDetails, "name">,
): string {
  return buildSlug(project.name);
}
