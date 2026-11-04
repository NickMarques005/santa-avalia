import { Form } from "@/features/form/types/form.types";
import { CompactCollaborator } from "@/features/user/types/user.types";
import { AcademicEvent } from "@/features/events/types/event.types";
import { Project } from "@/features/projects/types/project.types";
import { generateDefaultRubricLevels } from "../../features/form/types/form-scoring.types";

// IDs em base64
export const SINGLE_FORM_ID = "690e20a6-a724-832f-82af-bee12a966edf";
export const EVENT_FORM_ID = "8b7d3a9f-b9c1-4b68-ae4a-13df35b492c7";

export const mockActiveCollaborators: CompactCollaborator[] = [
  {
    id: "user-001",
    username: "maria.silva",
    name: "Maria Silva",
    avatar: "https://i.pravatar.cc/150?img=1",
    role: "gerente",
  },
  {
    id: "user-002",
    username: "joao.santos",
    name: "João Santos",
    avatar: "https://i.pravatar.cc/150?img=2",
    role: "avaliador",
  },
  {
    id: "user-003",
    username: "ana.costa",
    name: "Ana Paula Costa",
    avatar: "https://i.pravatar.cc/150?img=5",
    role: "avaliador",
  },
];

export const mockRelatedEvent: AcademicEvent = {
  id: "evt-2024-001",
  name: "Conferência Anual de Marketing 2024",
  slug: "conferencia-marketing-2024",
  shortDescription: "Evento de inovação e marketing digital",
  description:
    "A Conferência Anual de Marketing reúne profissionais e acadêmicos para discutir as tendências em branding, consumo e tecnologia.",
  status: "upcoming",
  isPublished: true,
  publishedAt: "2024-10-15T10:00:00Z",
  period: {
    id: "period-001",
    startDate: "2024-12-05",
    endDate: "2024-12-07",
    timezone: "America/Sao_Paulo",
    slots: [
      {
        id: "slot-001",
        recurrence: "single",
        date: "2024-12-05",
        startTime: "14:00",
        endTime: "18:00",
        meta: {
          title: "Sessão de Abertura",
          location: "Auditório Principal",
        },
      },
    ],
    meta: {
      name: "Período Principal",
    },
  },
  location: {
    name: "Centro de Convenções - São Paulo",
    address: "Av. Paulista, 1000 - São Paulo, SP",
    latitude: -23.561,
    longitude: -46.656,
  },
  image: {
    url: "https://picsum.photos/seed/marketing2024/800/400",
    imageId: "event-cover-001",
  },
  memberIds: ["user-001", "user-002", "user-003"],
  organizerIds: ["user-001"],
  members: [],
  organizers: [],
  projectIds: ["proj-2024-marketing"],
  settings: undefined,
  createdAt: "2024-10-01T10:00:00Z",
  updatedAt: new Date().toISOString(),
  deletedAt: null,
  archivedAt: null,
};

export const mockRelatedProject: Project = {
  id: "proj-2024-marketing",
  name: "Projeto Marketing 2024",
  description: "Projeto de análise e avaliação de estratégias de marketing.",
  image: {
    url: "https://picsum.photos/seed/project2024/600/300",
    imageId: "proj-img-001",
  },
  groupMembers: [
    {
      id: "user-002",
      name: "João Santos",
      email: "joao.santos@example.com",
      isLeader: true,
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      id: "user-003",
      name: "Ana Paula Costa",
      email: "ana.costa@example.com",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
  ],
  formIds: [EVENT_FORM_ID],
  eventId: "evt-2024-001",
  totalGrade: null,
  status: "submitted",
  submissionDate: "2024-12-06T16:00:00Z",
  createdAt: "2024-09-01T10:00:00Z",
  updatedAt: new Date().toISOString(),
};

/**
 * Mock completo com TODOS os 15 tipos de questões + title-description + image
 * Organizado em seções temáticas para facilitar teste
 */
/*
export const mockSingleForm: Form = {
  id: SINGLE_FORM_ID,
  type: "single",
  title: "Formulário Completo de Teste - Todos os Tipos de Questões",
  description:
    "Formulário usado para testar todos os 15 tipos de questões disponíveis no sistema.",

  header: {
    title: "Formulário de Teste Completo",
    description:
      "Este formulário contém todos os tipos de questões disponíveis para teste de renderização e funcionalidades.",
    bannerUrl: "https://picsum.photos/seed/form-complete/1200/300",
    imageReferenceUrl: "https://picsum.photos/seed/form-ref/400/400",
  },

  theme: {
    color: "blue",
  },

  settings: {
    visibility: "private",
    experience: {
      showQuestionNumbers: false,
      oneQuestionPerPage: false,
      showSectionProgress: true,
      autoSaveDraft: true,
      confirmBeforeSubmit: true,
      shuffleQuestions: true,
    },
    evaluation: {
      scoringMode: "none",
      requireManualFinalGrade: false,
      maxScore: 10,
      setAverageScore: true,
      averageScore: 5,
      requireJustificationBelowAverage: true,
      showWeightsToEvaluator: true,
    },
    submission: {
      mode: "singleWithRevision",
      allowSubmissionAfterEvent: false,
      confirmationMessage:
        "Obrigado por preencher o formulário! Suas respostas foram salvas com sucesso.",
    },
    reports: {
      includeComments: true,
      aggregationMethod: "mean",
      showScoreBreakdownByCriteria: true,
      generateComparativeCharts: true,
    },
    notifications: {
      notifyOnSubmission: true,
      notifyOnBelowAverage: true,
      channel: "both",
    },
  },

  sections: [
    // ========== SEÇÃO 1: Campos de Texto ==========
    {
      id: "section-001",
      title: "Campos de Texto",
      description: "Seção com campos de texto curto e longo, e e-mail",
      order: 0,
      content: [
        {
          id: "q-001",
          type: "question",
          order: 0,
          questionType: "short_text",
          question: "Qual é o seu nome completo?",
          description: "Digite seu nome como aparece em documentos oficiais",
          isRequired: true,
          placeholder: "Digite seu nome completo",
          activeFeatures: ["description"],
        },
        {
          id: "q-002",
          type: "question",
          order: 1,
          questionType: "email",
          question: "Qual é o seu e-mail?",
          isRequired: true,
          placeholder: "seu@email.com",
          activeFeatures: [],
        },
        {
          id: "q-003",
          type: "question",
          order: 2,
          questionType: "long_text",
          question: "Descreva brevemente sua experiência profissional",
          description:
            "Compartilhe suas experiências relevantes para esta avaliação",
          isRequired: false,
          placeholder: "Digite aqui sua experiência...",
          activeFeatures: ["description"],
        },
      ],
    },

    // ========== SEÇÃO 2: Campos de Escolha ==========
    {
      id: "section-002",
      title: "Campos de Escolha",
      description: "Múltipla escolha, checkboxes e dropdown",
      order: 1,
      content: [
        {
          id: "td-001",
          type: "title-description",
          order: 0,
          title: "Preferências e Interesses",
          description:
            "Nesta seção, queremos conhecer melhor suas preferências e áreas de interesse.",
          activeFeatures: [],
        },
        {
          id: "q-004",
          type: "question",
          order: 1,
          questionType: "multiple_choice",
          question: "Qual é sua área de formação principal?",
          isRequired: true,
          options: [
            { id: "opt-001", label: "Ciências Exatas" },
            { id: "opt-002", label: "Ciências Humanas" },
            { id: "opt-003", label: "Ciências Biológicas" },
            { id: "opt-004", label: "Engenharias" },
            { id: "opt-005", label: "Artes e Design" },
          ],
          optionsConfig: {
            allowOther: true,
            otherLabel: "Outra área",
          },
          activeFeatures: [],
        },
        {
          id: "q-005",
          type: "question",
          order: 2,
          questionType: "checkboxes",
          question:
            "Quais tecnologias você tem experiência? (selecione todas que se aplicam)",
          isRequired: false,
          options: [
            { id: "opt-006", label: "React" },
            { id: "opt-007", label: "Vue.js" },
            { id: "opt-008", label: "Angular" },
            { id: "opt-009", label: "Node.js" },
            { id: "opt-010", label: "Python" },
            { id: "opt-011", label: "Java" },
          ],
          optionsConfig: {
            allowOther: true,
            otherLabel: "Outra tecnologia",
          },
          activeFeatures: [],
        },
        {
          id: "q-006",
          type: "question",
          order: 3,
          questionType: "dropdown",
          question: "Qual é seu nível de experiência?",
          isRequired: true,
          placeholder: "Selecione seu nível",
          options: [
            { id: "opt-012", label: "Iniciante (0-2 anos)" },
            { id: "opt-013", label: "Intermediário (2-5 anos)" },
            { id: "opt-014", label: "Avançado (5-10 anos)" },
            { id: "opt-015", label: "Expert (10+ anos)" },
          ],
          activeFeatures: [],
        },
      ],
    },

    // ========== SEÇÃO 3: Escalas e Avaliações ==========
    {
      id: "section-003",
      title: "Escalas e Avaliações",
      description: "Linear scale e rating (estrelas)",
      order: 2,
      content: [
        {
          id: "img-001",
          type: "image",
          order: 0,
          title: "Avaliação de Satisfação",
          description: "Use as escalas abaixo para avaliar diferentes aspectos",
          image: {
            url: "https://picsum.photos/seed/satisfaction/600/300",
            alt: "Imagem de satisfação",
            alignment: "center",
            width: 500,
          },
          caption: "Escalas de 0 a 10 e estrelas de 1 a 5",
          activeFeatures: ["description", "caption"],
        },
        {
          id: "q-007",
          type: "question",
          order: 1,
          questionType: "linear_scale",
          question: "Qual a probabilidade de você recomendar este evento?",
          description: "0 = Muito improvável, 10 = Muito provável (NPS)",
          isRequired: true,
          scale: {
            min: 0,
            max: 10,
            step: 1,
            minLabel: "Muito improvável",
            maxLabel: "Muito provável",
          },
          activeFeatures: ["description"],
        },
        {
          id: "q-008",
          type: "question",
          order: 2,
          questionType: "rating",
          question: "Como você avalia a qualidade geral do conteúdo?",
          isRequired: true,
          scale: {
            max: 5,
            icon: "star",
          },
          activeFeatures: [],
        },
        {
          id: "q-009",
          type: "question",
          order: 3,
          questionType: "rating",
          question: "O quanto você gostou da apresentação?",
          isRequired: false,
          scale: {
            max: 5,
            icon: "heart",
          },
          activeFeatures: [],
        },
      ],
    },

    // ========== SEÇÃO 4: Data, Hora e Número ==========
    {
      id: "section-004",
      title: "Data, Hora e Valores Numéricos",
      description: "Campos de data, hora e número",
      order: 3,
      content: [
        {
          id: "q-010",
          type: "question",
          order: 0,
          questionType: "date",
          question: "Qual é a sua data de nascimento?",
          isRequired: true,
          placeholder: "DD/MM/AAAA",
          activeFeatures: ["includeYear"],
        },
        {
          id: "q-011",
          type: "question",
          order: 1,
          questionType: "time",
          question: "Qual horário você prefere para reuniões?",
          isRequired: false,
          placeholder: "HH:mm",
          activeFeatures: [],
        },
        {
          id: "q-012",
          type: "question",
          order: 2,
          questionType: "number",
          question: "Quantos anos de experiência você possui?",
          description: "Digite apenas números",
          isRequired: true,
          placeholder: "Digite um número",
          min: 0,
          max: 50,
          step: 1,
          activeFeatures: ["description"],
        },
      ],
    },

    // ========== SEÇÃO 5: Grids (Matrizes) ==========
    {
      id: "section-005",
      title: "Grids de Avaliação (Matrizes)",
      description: "Avalie múltiplos critérios usando matrizes",
      order: 4,
      endAction: "submit",
      content: [
        {
          id: "td-002",
          type: "title-description",
          order: 0,
          title: "Avaliação por Critérios",
          description:
            "Use as tabelas abaixo para avaliar diferentes aspectos do projeto. Cada linha representa um critério e cada coluna um nível de avaliação.",
          activeFeatures: [],
        },
        {
          id: "q-013",
          type: "question",
          order: 1,
          questionType: "multiple_choice_grid",
          question:
            "Avalie os seguintes aspectos do evento (uma opção por linha):",
          isRequired: true,
          grid: {
            rows: [
              "Qualidade do conteúdo",
              "Organização",
              "Infraestrutura",
              "Atendimento",
            ],
            cols: ["Péssimo", "Ruim", "Regular", "Bom", "Excelente"],
          },
          activeFeatures: [],
        },
        {
          id: "q-014",
          type: "question",
          order: 2,
          questionType: "checkbox_grid",
          question:
            "Quais competências você desenvolveu em cada área? (múltiplas opções por linha)",
          description:
            "Selecione todas as competências que você considera ter desenvolvido",
          isRequired: false,
          grid: {
            rows: ["Técnicas", "Comportamentais", "Gestão"],
            cols: [
              "Comunicação",
              "Liderança",
              "Trabalho em Equipe",
              "Resolução de Problemas",
            ],
          },
          activeFeatures: ["description"],
        },
      ],
    },

    // ========== SEÇÃO 6: Upload e Assinatura ==========
    {
      id: "section-006",
      title: "Upload de Arquivos e Assinatura",
      description: "Envie documentos e adicione sua assinatura",
      order: 5,
      content: [
        {
          id: "q-015",
          type: "question",
          order: 0,
          questionType: "file_upload",
          question: "Faça upload do seu currículo",
          description: "Formatos aceitos: PDF, DOC, DOCX (máximo 5MB)",
          isRequired: false,
          fileConfig: {
            maxFiles: 1,
            allowedTypes: [
              "application/pdf",
              "application/msword",
              "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            ],
            maxSizeMB: 5,
          },
          activeFeatures: ["description"],
        },
        {
          id: "q-016",
          type: "question",
          order: 1,
          questionType: "file_upload",
          question: "Envie imagens do seu projeto (opcional)",
          description:
            "Você pode enviar até 3 imagens. Formatos aceitos: JPG, PNG (máximo 10MB cada)",
          isRequired: false,
          fileConfig: {
            maxFiles: 3,
            allowedTypes: ["image/*"],
            maxSizeMB: 10,
          },
          activeFeatures: ["description"],
        },
        {
          id: "td-003",
          type: "title-description",
          order: 2,
          title: "Termo de Aceite",
          description:
            "Ao assinar abaixo, você confirma que todas as informações fornecidas são verdadeiras e que está de acordo com os termos de uso.",
          activeFeatures: [],
        },
        {
          id: "q-017",
          type: "question",
          order: 3,
          questionType: "signature",
          question: "Assinatura digital",
          description: "Clique no campo abaixo para adicionar sua assinatura",
          isRequired: true,
          activeFeatures: ["description"],
        },
      ],
    },

    // ========== SEÇÃO 7: Feedback Final ==========
    {
      id: "section-007",
      title: "Feedback Final",
      description: "Compartilhe seus comentários finais",
      order: 6,
      content: [
        {
          id: "q-018",
          type: "question",
          order: 0,
          questionType: "long_text",
          question: "Comentários ou sugestões adicionais",
          description:
            "Use este espaço para compartilhar qualquer feedback adicional que não foi abordado nas questões anteriores",
          isRequired: false,
          placeholder: "Digite seus comentários aqui...",
          activeFeatures: ["description"],
        },
      ],
    },
  ],

  collaborators: mockActiveCollaborators,
  isPublished: true,
  status: "published",
  createdAt: "2024-10-15T10:30:00Z",
  updatedAt: new Date().toISOString(),
};*/

export const mockSingleForm: Form = {
  id: SINGLE_FORM_ID,
  type: "single",
  title: "Formulário de Avaliação com Sistema de Pontuação",
  description:
    "Formulário configurado com pesos, rubricas e validação de nota média",

  header: {
    title: "Avaliação de Desempenho Acadêmico",
    description:
      "Este formulário avalia diferentes aspectos do desempenho. Cada questão possui peso diferente na nota final.",
    bannerUrl: "https://picsum.photos/seed/scoring-form/1200/300",
    imageReferenceUrl: "https://picsum.photos/seed/scoring-ref/400/400",
  },

  theme: {
    color: "blue",
  },

  // ========== SCORING CONFIG ==========
  scoring: {
    enabled: true,
    maxScore: 10,
    scale: { min: 0, max: 10 },
    autoDistribute: false, // Distribuição manual de pesos
    showPointsPreview: true,
  },

  // ========== SETTINGS ==========
  settings: {
    visibility: "private",
    experience: {
      showQuestionNumbers: true,
      oneQuestionPerPage: false,
      showSectionProgress: true,
      autoSaveDraft: true,
      confirmBeforeSubmit: true,
      shuffleQuestions: false,
    },
    evaluation: {
      scoringMode: "enabled", // Scoring ativo
      requireManualFinalGrade: false,
      maxScore: 10,
      setAverageScore: true,
      averageScore: 5, // Média = 5
      requireJustificationBelowAverage: true, // Exige justificativa se < 5
      showWeightsToEvaluator: true, // Mostra pesos durante avaliação
    },
    submission: {
      mode: "singleWithRevision",
      allowSubmissionAfterEvent: false,
      confirmationMessage: "Avaliação enviada com sucesso!",
    },
    reports: {
      includeComments: true,
      aggregationMethod: "mean",
      showScoreBreakdownByCriteria: true,
      generateComparativeCharts: true,
    },
    notifications: {
      notifyOnSubmission: true,
      notifyOnBelowAverage: true,
      channel: "inApp",
    },
  },

  // ========== SECTIONS WITH WEIGHTS ==========
  sections: [
    // ========== SEÇÃO 1: 40% (4 pontos) ==========
    {
      id: "section-scoring-001",
      title: "Compreensão Conceitual",
      description: "Avaliação do entendimento de conceitos fundamentais",
      order: 0,

      // Peso da seção
      weight: {
        enabled: true,
        percentage: 40, // 40% do formulário
        maxPoints: 4, // 40% de 10 = 4 pontos
      },

      content: [
        // Q1: Linear Scale - AUTO (60% da seção = 2.4 pts)
        {
          id: "q-scoring-001",
          type: "question",
          order: 0,
          questionType: "linear_scale",
          question:
            "Em uma escala de 0 a 10, qual seu nível de compreensão sobre o tema?",
          description: "0 = Nenhuma compreensão, 10 = Compreensão total",
          isRequired: true,
          scale: {
            min: 0,
            max: 10,
            step: 1,
            minLabel: "Nenhuma",
            maxLabel: "Total",
          },
          activeFeatures: ["description"],

          // Peso da questão
          weight: {
            enabled: true,
            percentage: 60, // 60% da seção
            maxPoints: 2.4, // 60% de 4 = 2.4 pontos
            scoringType: "auto",
          },
        },

        // Q2: Multiple Choice - AUTO com pesos nas opções (40% = 1.6 pts)
        {
          id: "q-scoring-002",
          type: "question",
          order: 1,
          questionType: "multiple_choice",
          question:
            "Qual alternativa melhor descreve o conceito de 'pontuação normalizada'?",
          isRequired: true,
          options: [
            {
              id: "opt-001",
              label: "É a pontuação ajustada para uma escala padrão",
              // Resposta correta = peso total (1.6 pts)
              weight: {
                enabled: true,
                points: 1.6,
                isCorrect: true,
              },
            },
            {
              id: "opt-002",
              label: "É a média das pontuações",
              weight: {
                enabled: true,
                points: 0.8, // Resposta parcial
                isCorrect: false,
              },
            },
            {
              id: "opt-003",
              label: "É a soma de todas as notas",
              weight: {
                enabled: true,
                points: 0, // Incorreta
                isCorrect: false,
              },
            },
            {
              id: "opt-004",
              label: "Não sei",
              weight: {
                enabled: true,
                points: 0,
                isCorrect: false,
              },
            },
          ],
          activeFeatures: [],

          weight: {
            enabled: true,
            percentage: 40, // 40% da seção
            maxPoints: 1.6, // 40% de 4 = 1.6 pontos
            scoringType: "auto",
          },
        },
      ],
    },

    // ========== SEÇÃO 2: 30% (3 pontos) ==========
    {
      id: "section-scoring-002",
      title: "Análise Crítica",
      description: "Capacidade de análise e argumentação",
      order: 1,

      weight: {
        enabled: true,
        percentage: 30, // 30% do formulário
        maxPoints: 3, // 30% de 10 = 3 pontos
      },

      content: [
        // Q3: Long Text - MANUAL com rubrica (100% = 3 pts)
        {
          id: "q-scoring-003",
          type: "question",
          order: 0,
          questionType: "long_text",
          question:
            "Explique com suas palavras como o sistema de pontuação ponderada funciona",
          description:
            "Seja claro e objetivo em sua explicação (mínimo 100 caracteres)",
          isRequired: true,
          placeholder: "Digite sua resposta aqui...",
          activeFeatures: ["description"],

          weight: {
            enabled: true,
            percentage: 100, // 100% da seção
            maxPoints: 3, // 100% de 3 = 3 pontos
            scoringType: "manual",
          },

          // Rubrica para avaliação manual
          rubric: {
            enabled: true,
            requireJustification: false,
            levels: generateDefaultRubricLevels(3, "q-scoring-003"), // Gera 4 níveis com pontuação fixa
            // Níveis gerados:
            // - Excelente: 3 pts
            // - Bom: 2.1 pts
            // - Regular: 1.5 pts
            // - Insuficiente: 0 pts
          },
        },
      ],
    },

    // ========== SEÇÃO 3: 30% (3 pontos) ==========
    {
      id: "section-scoring-003",
      title: "Dados Complementares e Avaliação Geral",
      description: "Informações adicionais e avaliação final",
      order: 2,
      endAction: "submit",

      weight: {
        enabled: true,
        percentage: 30, // 30% do formulário
        maxPoints: 3, // 30% de 10 = 3 pontos
      },

      content: [
        // Q4: Email - NONE (sem peso)
        {
          id: "q-scoring-004",
          type: "question",
          order: 0,
          questionType: "email",
          question: "Qual é o seu e-mail para contato?",
          description: "Campo informativo, não pontuável",
          isRequired: true,
          placeholder: "seu@email.com",
          activeFeatures: ["description"],

          // SEM PESO (questão do tipo "none")
        },

        // Q5: Rating - AUTO (100% da seção = 3 pts)
        {
          id: "q-scoring-005",
          type: "question",
          order: 1,
          questionType: "rating",
          question:
            "Como você avalia a clareza das instruções deste formulário?",
          isRequired: true,
          scale: {
            max: 5,
            icon: "star",
          },
          activeFeatures: [],

          weight: {
            enabled: true,
            percentage: 100, // 100% da seção (Q4 não tem peso)
            maxPoints: 3, // 100% de 3 = 3 pontos
            scoringType: "auto",
          },
        },
      ],
    },
  ],

  collaborators: [],
  isPublished: true,
  status: "published",
  createdAt: "2024-10-15T10:30:00Z",
  updatedAt: new Date().toISOString(),
};

export const mockEventForm: Form = {
  id: EVENT_FORM_ID,
  type: "event",
  eventId: "evt-2024-001",
  projectId: "proj-2024-marketing",
  title: "Avaliação da Conferência 2024",
  description: "Avalie os aspectos do evento, palestras e organização.",
  header: {
    title: "Conferência Anual de Marketing 2024",
    description:
      "Queremos ouvir sua opinião sobre o evento! Compartilhe sua experiência e nos ajude a melhorar.",
    bannerUrl: "https://picsum.photos/seed/marketing2024/1200/300",
    imageReferenceUrl: "https://picsum.photos/seed/project-ref/400/400",
  },
  theme: {
    color: "red",
  },
  sections: [
    {
      id: "section-001",
      title: "Participante",
      order: 0,
      content: [
        {
          id: "q-001",
          type: "question",
          order: 0,
          questionType: "short_text",
          question: "Nome completo",
          isRequired: true,
          placeholder: "Digite seu nome completo",
          activeFeatures: [],
        },
        {
          id: "q-002",
          type: "question",
          order: 1,
          questionType: "email",
          question: "E-mail",
          isRequired: true,
          placeholder: "seu@email.com",
          activeFeatures: [],
        },
      ],
    },
    {
      id: "section-002",
      title: "Avaliação do Evento",
      order: 1,
      content: [
        {
          id: "q-003",
          type: "question",
          order: 0,
          questionType: "rating",
          question: "Como você avalia o evento de forma geral?",
          isRequired: true,
          scale: {
            max: 5,
            icon: "star",
          },
          activeFeatures: [],
        },
        {
          id: "q-004",
          type: "question",
          order: 1,
          questionType: "checkboxes",
          question: "Quais aspectos você mais gostou?",
          isRequired: false,
          options: [
            { id: "opt-001", label: "Palestras" },
            { id: "opt-002", label: "Networking" },
            { id: "opt-003", label: "Organização" },
            { id: "opt-004", label: "Local" },
          ],
          optionsConfig: {
            allowOther: true,
            otherLabel: "Outro",
          },
          activeFeatures: [],
        },
        {
          id: "q-005",
          type: "question",
          order: 2,
          questionType: "linear_scale",
          question: "Qual a probabilidade de você recomendar este evento?",
          description: "0 = Muito improvável, 10 = Muito provável",
          isRequired: true,
          scale: {
            min: 0,
            max: 10,
            minLabel: "Muito improvável",
            maxLabel: "Muito provável",
          },
          activeFeatures: ["description"],
        },
      ],
    },
    {
      id: "section-003",
      title: "Feedback Adicional",
      order: 2,
      content: [
        {
          id: "td-001",
          type: "title-description",
          order: 0,
          title: "Sua opinião é importante!",
          description:
            "Compartilhe mais detalhes sobre sua experiência no evento. Seus comentários nos ajudam a melhorar.",
          activeFeatures: [],
        },
        {
          id: "q-006",
          type: "question",
          order: 1,
          questionType: "long_text",
          question: "Comentários gerais",
          isRequired: false,
          placeholder: "Escreva seus comentários aqui...",
          activeFeatures: [],
        },
        {
          id: "q-007",
          type: "question",
          order: 2,
          questionType: "long_text",
          question: "Sugestões de melhoria",
          description: "O que poderíamos fazer melhor na próxima edição?",
          isRequired: false,
          placeholder: "Compartilhe suas sugestões...",
          activeFeatures: ["description"],
        },
      ],
    },
  ],
  collaborators: [],
  isPublished: true,
  status: "published",
  createdAt: "2024-10-15T10:30:00Z",
  updatedAt: new Date().toISOString(),
};

// Funções auxiliares para fetch
export const fetchFormById = async (
  formId: string | null,
): Promise<Form | null> => {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (!formId) return null;

  if (formId === EVENT_FORM_ID) {
    return mockEventForm;
  }

  if (formId === SINGLE_FORM_ID) {
    return mockSingleForm;
  }

  return null;
};

export const fetchRelatedEvent = async (): Promise<AcademicEvent | null> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return mockRelatedEvent;
};

export const fetchRelatedProject = async (): Promise<Project | null> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return mockRelatedProject;
};

export const fetchActiveCollaborators = async (): Promise<
  CompactCollaborator[]
> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return mockActiveCollaborators;
};
