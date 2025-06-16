import { Form, FormQuestion, FormSection } from "@shared/types/features/form/form";

const formQuestions1: FormQuestion[] = [
    {
        id: "q1",
        question: "Qual o objetivo principal do projeto?",
        type: "long_text",
        isRequired: true,
        order: 1,
    },
    {
        id: "q2",
        question: "Quais tecnologias foram utilizadas?",
        type: "short_text",
        isRequired: true,
        order: 2,
    },
    {
        id: "q3",
        question: "O projeto foi entregue no prazo?",
        type: "multiple_choice",
        options: ["Sim", "Não", "Parcialmente"],
        isRequired: true,
        order: 3,
    }
];

const formSections1: FormSection[] = [
    {
        id: "s1",
        title: "Informações Gerais",
        description: "Detalhes básicos do projeto",
        questions: formQuestions1,
        order: 1
    }
];

export const mockForms: Form[] = [
    {
        _id: "f1",
        title: "Avaliação Projeto Sistema de Reservas",
        description: "Formulário para avaliar o sistema de reservas online.",
        sections: formSections1,
        createdBy: "u10",
        eventId: "1",
        projectId: "p1",
        isPublished: true,
        createdAt: "2025-05-01T12:00:00.000Z",
        updatedAt: "2025-05-02T15:00:00.000Z",
        status: "published"
    },
    {
        _id: "f2",
        title: "Avaliação Projeto Aplicativo Saúde Mental",
        sections: [
            {
                id: "s2",
                title: "Parte 1",
                questions: [
                    {
                        id: "q4",
                        question: "O app é intuitivo?",
                        type: "linear_scale",
                        scale: { min: 1, max: 5, minLabel: "Nada", maxLabel: "Muito" },
                        isRequired: true,
                        order: 1
                    },
                    {
                        id: "q5",
                        question: "Comentários adicionais",
                        type: "long_text",
                        isRequired: false,
                        order: 2
                    }
                ],
                order: 1
            }
        ],
        createdBy: "u12",
        eventId: "1",
        projectId: "p2",
        isPublished: true,
        createdAt: "2025-05-10T09:00:00.000Z",
        updatedAt: "2025-05-12T12:00:00.000Z",
        status: "published"
    },
    {
        _id: "f3",
        title: "Avaliação Robô Autônomo",
        sections: [
            {
                id: "s3",
                title: "Desempenho",
                questions: [
                    {
                        id: "q6",
                        question: "O robô atingiu os objetivos propostos?",
                        type: "multiple_choice",
                        options: ["Sim", "Não"],
                        isRequired: true,
                        order: 1
                    },
                    {
                        id: "q7",
                        question: "Comentários do avaliador",
                        type: "long_text",
                        isRequired: false,
                        order: 2
                    }
                ],
                order: 1
            }
        ],
        createdBy: "u13",
        eventId: "2",
        projectId: "p3",
        isPublished: true,
        createdAt: "2025-06-01T14:00:00.000Z",
        updatedAt: "2025-06-02T17:00:00.000Z",
        status: "published"
    },
    {
        _id: "f4",
        title: "Avaliação Website Portfólio",
        sections: [
            {
                id: "s4",
                title: "Design e Usabilidade",
                questions: [
                    {
                        id: "q8",
                        question: "O design é atrativo?",
                        type: "multiple_choice",
                        options: ["Sim", "Não"],
                        isRequired: true,
                        order: 1
                    },
                    {
                        id: "q9",
                        question: "O site é responsivo?",
                        type: "multiple_choice",
                        options: ["Sim", "Não"],
                        isRequired: true,
                        order: 2
                    }
                ],
                order: 1
            }
        ],
        createdBy: "u15",
        eventId: "2",
        projectId: "p4",
        isPublished: true,
        createdAt: "2025-06-10T10:00:00.000Z",
        updatedAt: "2025-06-11T12:00:00.000Z",
        status: "published"
    },
    {
        _id: "f5",
        title: "Avaliação Sistema IoT",
        sections: [
            {
                id: "s5",
                title: "Funcionalidade",
                questions: [
                    {
                        id: "q10",
                        question: "O sistema monitorou corretamente os dados?",
                        type: "multiple_choice",
                        options: ["Sim", "Não", "Parcialmente"],
                        isRequired: true,
                        order: 1
                    },
                    {
                        id: "q11",
                        question: "Comentários",
                        type: "long_text",
                        isRequired: false,
                        order: 2
                    }
                ],
                order: 1
            }
        ],
        createdBy: "u16",
        eventId: "4",
        projectId: "p5",
        isPublished: true,
        createdAt: "2025-07-01T08:00:00.000Z",
        updatedAt: "2025-07-02T09:00:00.000Z",
        status: "published"
    }
];