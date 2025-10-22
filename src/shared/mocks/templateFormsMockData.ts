import { FormTemplate } from "../types/features/form/form.types";

export const mockTemplateForms: FormTemplate[] = [
  {
    id: "form-temp-001",
    title: "Formulário de Avaliação de Projeto",
    description: "Modelo para avaliação de trabalhos finais.",
    sections: [
      {
        id: "sec-001",
        title: "Informações Gerais",
        order: 1,
        questions: [
          {
            id: "q-001",
            question: "Qual o nome do projeto?",
            type: "short_text",
            isRequired: true,
            order: 1,
          },
          {
            id: "q-002",
            question: "Descreva brevemente o objetivo do projeto.",
            type: "long_text",
            isRequired: true,
            order: 2,
          },
        ],
      },
      {
        id: "sec-002",
        title: "Critérios Técnicos",
        order: 2,
        questions: [
          {
            id: "q-003",
            question: "Qualidade técnica do projeto",
            type: "linear_scale",
            isRequired: true,
            order: 1,
            scale: { min: 1, max: 5, minLabel: "Ruim", maxLabel: "Excelente" },
          },
        ],
      },
    ],
    createdBy: ["admin-user"],
    templateAddedBy: "admin-user",
    createdAt: "2025-07-01T14:00:00Z",
  },
];
