import type { Form } from "@/shared/types/features/form/form.types";

export const mockLatestFormBuilderForms: Form[] = [
  {
    id: "form-1",
    title: "Formulário de Inscrição",
    description: "Formulário para coleta de dados de inscrição em eventos",
    sections: [
      {
        id: "s-1",
        title: "Dados Pessoais",
        description: "Informações básicas do participante",
        order: 0,
        questions: [
          {
            id: "q-1-1",
            question: "Nome completo",
            type: "short_text",
            isRequired: true,
            order: 0,
          },
          {
            id: "q-1-2",
            question: "E-mail",
            type: "short_text",
            isRequired: true,
            order: 1,
          },
          {
            id: "q-1-3",
            question: "Data de nascimento",
            type: "date",
            isRequired: false,
            order: 2,
          },
        ],
      },
      {
        id: "s-2",
        title: "Informações do Evento",
        order: 1,
        questions: [
          {
            id: "q-2-1",
            question: "Você participa de qual trilha?",
            type: "dropdown",
            isRequired: true,
            order: 0,
            options: ["Trilha A", "Trilha B", "Trilha C"],
          },
        ],
      },
    ],
    createdBy: ["user-1"],
    updatedBy: ["user-2", "user-1"],
    type: "event",
    eventId: "event-123",
    projectId: undefined,
    isPublished: true,
    publishedBy: "user-2",
    createdAt: "2025-09-15T08:00:00.000Z",
    updatedAt: "2025-10-01T10:00:00.000Z",
    status: "published",
  },
  {
    id: "form-2",
    title: "Avaliação de Satisfação",
    description: "Formulário para avaliar a satisfação dos participantes",
    sections: [
      {
        id: "s-1",
        title: "Avaliação",
        order: 0,
        questions: [
          {
            id: "q-1",
            question: "Como você avalia a organização do evento?",
            type: "linear_scale",
            isRequired: true,
            order: 0,
            scale: { min: 1, max: 5, minLabel: "Ruim", maxLabel: "Excelente" },
          },
          {
            id: "q-2",
            question: "Comentário adicional",
            type: "long_text",
            isRequired: false,
            order: 1,
          },
        ],
      },
    ],
    createdBy: ["user-3"],
    type: "single",
    isPublished: true,
    publishedBy: "user-3",
    createdAt: "2025-09-20T11:00:00.000Z",
    updatedAt: "2025-09-28T14:30:00.000Z",
    status: "published",
  },
  {
    id: "form-3",
    title: "Feedback do Palestrante",
    description: "Coleta de feedback sobre as apresentações",
    sections: [
      {
        id: "s-1",
        title: "Feedback",
        order: 0,
        questions: [
          {
            id: "q-1",
            question: "Nome do palestrante (opcional)",
            type: "short_text",
            isRequired: false,
            order: 0,
          },
          {
            id: "q-2",
            question: "Qual a nota do palestrante?",
            type: "linear_scale",
            isRequired: true,
            order: 1,
            scale: { min: 1, max: 5 },
          },
        ],
      },
    ],
    createdBy: ["user-2"],
    type: "event",
    isPublished: false,
    createdAt: "2025-10-02T16:00:00.000Z",
    updatedAt: "2025-10-03T09:15:00.000Z",
    status: "draft",
  },
  {
    id: "form-4",
    title: "Cadastro de Participantes",
    description: "Formulário completo para cadastro de novos participantes",
    sections: [
      {
        id: "s-1",
        title: "Identificação",
        order: 0,
        questions: [
          { id: "q-1", question: "Nome", type: "short_text", isRequired: true, order: 0 },
          { id: "q-2", question: "E-mail", type: "short_text", isRequired: true, order: 1 },
        ],
      },
      {
        id: "s-2",
        title: "Informações Adicionais",
        order: 1,
        questions: [
          { id: "q-3", question: "Área de atuação", type: "dropdown", isRequired: false, order: 0, options: ["Pesquisa", "Ensino", "Administração"] },
        ],
      },
    ],
    createdBy: ["user-4"],
    type: "single",
    isPublished: true,
    publishedBy: "user-4",
    createdAt: "2025-08-10T09:00:00.000Z",
    updatedAt: "2025-09-25T11:20:00.000Z",
    status: "published",
  },
  {
    id: "form-5",
    title: "Pesquisa de Interesse",
    description: "Levantamento de interesse em temas futuros",
    sections: [
      {
        id: "s-1",
        title: "Interesses",
        order: 0,
        questions: [
          { id: "q-1", question: "Quais temas te interessam?", type: "checkboxes", isRequired: false, order: 0, options: ["IA", "Front-end", "Back-end", "UX"] },
          { id: "q-2", question: "Comentário", type: "long_text", isRequired: false, order: 1 },
        ],
      },
    ],
    createdBy: ["user-1"],
    type: "single",
    isPublished: false,
    createdAt: "2025-10-04T14:00:00.000Z",
    updatedAt: "2025-10-04T15:45:00.000Z",
    status: "draft",
  },
];

export default mockLatestFormBuilderForms;