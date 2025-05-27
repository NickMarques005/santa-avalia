export type EvaluationStatus = "pending" | "completed" | "not_evaluated";

export interface EvaluationAnswer {
    questionId: string;
    sectionId: string;
    answer: string | string[] | number;
}

export interface Evaluation {
    _id: string;
    formId: string;
    projectId: string;
    evaluatorId: string;
    eventId: string;
    answers: EvaluationAnswer[];
    generalFeedback?: string;
    status: EvaluationStatus;
    createdAt: string;
    updatedAt: string;
}
