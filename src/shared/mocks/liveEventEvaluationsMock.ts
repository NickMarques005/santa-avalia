// liveEventEvaluationsMockData.ts
import type { FormattedEvaluation } from "@/shared/types/features/evaluation/evaluation.types";

const liveEventEvaluationsMock: FormattedEvaluation[] = [
  {
    id: "live-eval-1",
    title: "Avaliação Técnica - Sistema de Gestão",
    projectName: "Sistema de Gestão Escolar Inteligente",
    eventName: "Feira de Ciências 2025",
    status: "in_progress",
    finalGrade: 0,
    formId: "form-tech-eval-1",
    projectId: "live-proj-1",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [
      {
        questionId: "q1",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 9,
      },
      {
        questionId: "q2",
        sectionId: "s1",
        questionType: "long_text",
        answer: "Excelente implementação do sistema de cache.",
      }
    ],
    generalFeedback: "Projeto bem estruturado, aguardando conclusão da avaliação.",
    createdAt: new Date("2025-01-08T10:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T14:30:00").toISOString(),
  },
  {
    id: "live-eval-2",
    title: "Avaliação de Apresentação - Sistema de Gestão",
    projectName: "Sistema de Gestão Escolar Inteligente",
    eventName: "Feira de Ciências 2025",
    status: "completed",
    finalGrade: 9.2,
    formId: "form-presentation-1",
    projectId: "live-proj-1",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [
      {
        questionId: "q1",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 9,
      },
      {
        questionId: "q2",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 10,
      },
      {
        questionId: "q3",
        sectionId: "s2",
        questionType: "long_text",
        answer: "Apresentação clara e objetiva, demonstrando domínio do tema.",
      }
    ],
    generalFeedback: "Excelente apresentação. Grupo demonstrou segurança e conhecimento técnico.",
    createdAt: new Date("2025-01-08T11:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T15:00:00").toISOString(),
  },
  {
    id: "live-eval-3",
    title: "Avaliação Técnica - App Saúde Mental",
    projectName: "App de Saúde Mental e Bem-Estar",
    eventName: "Feira de Ciências 2025",
    status: "completed",
    finalGrade: 8.5,
    formId: "form-tech-eval-2",
    projectId: "live-proj-2",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [
      {
        questionId: "q1",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 8,
      },
      {
        questionId: "q2",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 9,
      },
      {
        questionId: "q3",
        sectionId: "s2",
        questionType: "long_text",
        answer: "Interface intuitiva e funcionalidades bem implementadas.",
      }
    ],
    generalFeedback: "Bom projeto com foco em usabilidade. Sugestão: implementar notificações push.",
    createdAt: new Date("2025-01-09T09:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T16:00:00").toISOString(),
  },
  {
    id: "live-eval-4",
    title: "Avaliação de Inovação - E-commerce",
    projectName: "E-commerce Sustentável Zero Waste",
    eventName: "Feira de Ciências 2025",
    status: "paused",
    finalGrade: 0,
    formId: "form-innovation-1",
    projectId: "live-proj-3",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [
      {
        questionId: "q1",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 10,
      },
      {
        questionId: "q2",
        sectionId: "s1",
        questionType: "multiple_choice",
        answer: "option_a",
      }
    ],
    generalFeedback: undefined,
    createdAt: new Date("2025-01-09T13:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T13:45:00").toISOString(),
  },
  {
    id: "live-eval-5",
    title: "Avaliação de Modelo de Negócio - E-commerce",
    projectName: "E-commerce Sustentável Zero Waste",
    eventName: "Feira de Ciências 2025",
    status: "completed",
    finalGrade: 9.7,
    formId: "form-business-1",
    projectId: "live-proj-3",
    evaluatorId: "evaluator-2",
    eventId: "evt-live-1",
    answers: [
      {
        questionId: "q1",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 10,
      },
      {
        questionId: "q2",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 9,
      },
      {
        questionId: "q3",
        sectionId: "s2",
        questionType: "long_text",
        answer: "Modelo de negócio sustentável e inovador. Grande potencial de mercado.",
      }
    ],
    generalFeedback: "Excelente análise de mercado e proposta de valor clara.",
    createdAt: new Date("2025-01-09T14:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T16:30:00").toISOString(),
  },
  {
    id: "live-eval-6",
    title: "Avaliação Técnica - Plataforma EAD",
    projectName: "Plataforma EAD com Gamificação",
    eventName: "Feira de Ciências 2025",
    status: "completed",
    finalGrade: 8.9,
    formId: "form-tech-eval-4",
    projectId: "live-proj-5",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [
      {
        questionId: "q1",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 9,
      },
      {
        questionId: "q2",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 9,
      },
      {
        questionId: "q3",
        sectionId: "s2",
        questionType: "long_text",
        answer: "Gamificação bem implementada com sistema de pontos e badges eficiente.",
      }
    ],
    generalFeedback: "Plataforma robusta com excelente UX. Sistema de gamificação engaja os usuários.",
    createdAt: new Date("2025-01-08T14:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T10:00:00").toISOString(),
  },
  {
    id: "live-eval-7",
    title: "Avaliação de Apresentação - Plataforma EAD",
    projectName: "Plataforma EAD com Gamificação",
    eventName: "Feira de Ciências 2025",
    status: "available",
    finalGrade: 0,
    formId: "form-presentation-2",
    projectId: "live-proj-5",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [],
    generalFeedback: undefined,
    createdAt: new Date("2025-01-09T11:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T11:00:00").toISOString(),
  },
  {
    id: "live-eval-8",
    title: "Avaliação Técnica - IoT Agricultura",
    projectName: "IoT para Agricultura de Precisão",
    eventName: "Feira de Ciências 2025",
    status: "completed",
    finalGrade: 9.4,
    formId: "form-tech-eval-5",
    projectId: "live-proj-6",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [
      {
        questionId: "q1",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 9,
      },
      {
        questionId: "q2",
        sectionId: "s1",
        questionType: "linear_scale",
        answer: 10,
      },
      {
        questionId: "q3",
        sectionId: "s2",
        questionType: "long_text",
        answer: "Solução inovadora com aplicação prática imediata. Sensores bem calibrados.",
      }
    ],
    generalFeedback: "Projeto com grande impacto social e ambiental. Implementação técnica sólida.",
    createdAt: new Date("2025-01-08T15:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T09:30:00").toISOString(),
  },
  {
    id: "live-eval-9",
    title: "Avaliação de Impacto Social - Assistente Virtual",
    projectName: "Assistente Virtual para Idosos",
    eventName: "Feira de Ciências 2025",
    status: "available",
    finalGrade: 0,
    formId: "form-social-impact-1",
    projectId: "live-proj-7",
    evaluatorId: "evaluator-2",
    eventId: "evt-live-1",
    answers: [],
    generalFeedback: undefined,
    createdAt: new Date("2025-01-09T15:30:00").toISOString(),
    updatedAt: new Date("2025-01-09T15:30:00").toISOString(),
  },
  {
    id: "live-eval-10",
    title: "Avaliação Técnica - Blockchain Cadeia Produtiva",
    projectName: "Blockchain para Cadeia Produtiva",
    eventName: "Feira de Ciências 2025",
    status: "no_show",
    finalGrade: 0,
    formId: "form-tech-eval-6",
    projectId: "live-proj-8",
    evaluatorId: "evaluator-1",
    eventId: "evt-live-1",
    answers: [],
    generalFeedback: "Grupo não compareceu à apresentação.",
    createdAt: new Date("2025-01-09T10:00:00").toISOString(),
    updatedAt: new Date("2025-01-09T10:30:00").toISOString(),
  },
];

export const mockFetchLiveEventEvaluations = async (
  eventId: string,
  opts?: { page?: number; pageSize?: number; status?: string }
): Promise<{ items: FormattedEvaluation[]; total: number }> => {
  const { page = 1, pageSize = 20, status } = opts ?? {};

  // Simula delay de rede
  await new Promise((r) => setTimeout(r, 700));

  let filtered = liveEventEvaluationsMock;
  
  // Filtra por status se especificado
  if (status && status !== "all") {
    filtered = filtered.filter((e) => e.status === status);
  }

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const items = filtered.slice(start, end);

  return {
    items,
    total: filtered.length,
  };
};