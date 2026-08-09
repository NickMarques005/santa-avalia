import { FormQuestionType } from "../../form/types/form-question-config.types";

export type EvaluationStatus =
  | "available"          // Evento começou, avaliação disponível para iniciar
  | "in_progress"        // Avaliação sendo feita no momento
  | "paused"             // Avaliação iniciada mas interrompida (salva parcialmente)
  | "completed"          // Avaliação concluída e enviada
  | "not_evaluated"      // Avaliação não realizada (evento acabou e não foi feita)
  | "no_show";           // Grupo/projeto não compareceu

export interface EvaluationAnswer {
    questionId: string;
    sectionId: string;
    questionType: FormQuestionType;
    answer: string | string[] | number;
    notes?: string;
}

export interface Evaluation {
    id: string;
    formId: string;
    projectId: string;
    evaluatorId: string;
    eventId: string;
    answers: EvaluationAnswer[];
    generalFeedback?: string;
    status: EvaluationStatus;
    createdAt?: string;
    updatedAt?: string;
}

export interface FormattedEvaluation extends Evaluation {
  title: string;
  projectName: string;
  eventName: string;
  finalGrade: number;
}

export interface CompactEvaluationView {
  id: string;
  title: string;
  projectName?: string;
  projectAvatarUrl?: string;
  eventName?: string;
  finalGrade?: number;
  status?: EvaluationStatus;
}