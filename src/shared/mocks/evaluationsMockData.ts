import { Evaluation } from "@shared/types/features/evaluation/evaluation";

export const mockEvaluations: Evaluation[] = [
    {
        _id: "e1",
        formId: "f1",
        projectId: "p1",
        evaluatorId: "u20",
        eventId: "1",
        answers: [
            { questionId: "q1", sectionId: "s1", answer: "Desenvolver um sistema eficiente para reservas." },
            { questionId: "q2", sectionId: "s1", answer: "React, Node.js, MongoDB" },
            { questionId: "q3", sectionId: "s1", answer: "Sim" }
        ],
        generalFeedback: "Ótimo projeto, cumpriu todos os requisitos.",
        status: "completed",
        createdAt: "2025-05-20T15:00:00.000Z",
        updatedAt: "2025-05-21T16:00:00.000Z"
    },
    {
        _id: "e2",
        formId: "f2",
        projectId: "p2",
        evaluatorId: "u21",
        eventId: "1",
        answers: [
            { questionId: "q4", sectionId: "s2", answer: 4 },
            { questionId: "q5", sectionId: "s2", answer: "Interface intuitiva, porém pode melhorar o desempenho." }
        ],
        status: "completed",
        createdAt: "2025-05-22T14:00:00.000Z",
        updatedAt: "2025-05-23T15:00:00.000Z"
    },
    {
        _id: "e3",
        formId: "f3",
        projectId: "p3",
        evaluatorId: "u22",
        eventId: "2",
        answers: [
            { questionId: "q6", sectionId: "s3", answer: "Sim" },
            { questionId: "q7", sectionId: "s3", answer: "Muito bom desempenho geral." }
        ],
        status: "completed",
        createdAt: "2025-06-10T11:00:00.000Z",
        updatedAt: "2025-06-11T12:00:00.000Z"
    },
    {
        _id: "e4",
        formId: "f4",
        projectId: "p4",
        evaluatorId: "u23",
        eventId: "2",
        answers: [
            { questionId: "q8", sectionId: "s4", answer: "Sim" },
            { questionId: "q9", sectionId: "s4", answer: "Sim" }
        ],
        generalFeedback: "Boa usabilidade, design limpo.",
        status: "completed",
        createdAt: "2025-06-20T09:00:00.000Z",
        updatedAt: "2025-06-21T10:00:00.000Z"
    },
    {
        _id: "e5",
        formId: "f5",
        projectId: "p5",
        evaluatorId: "u24",
        eventId: "4",
        answers: [
            { questionId: "q10", sectionId: "s5", answer: "Parcialmente" },
            { questionId: "q11", sectionId: "s5", answer: "Alguns dados ficaram inconsistentes." }
        ],
        status: "pending",
        createdAt: "2025-07-05T13:00:00.000Z",
        updatedAt: "2025-07-06T14:00:00.000Z"
    }
];