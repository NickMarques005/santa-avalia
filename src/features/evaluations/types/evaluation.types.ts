import { FormQuestionType } from "../../form/types/form-question-config.types";
import { QuestionResponseValue, QuestionScoringData } from "../../form/types/form.response.types";

export type EvaluationStatus =
  | "scheduled"           // Avaliação agendada, ainda fora da janela (evento não é in_progress ou Occurrence não abriu)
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
    answer: QuestionResponseValue; // era string | string[] | number — não cobria grid/boolean
    scoringData?: QuestionScoringData; // rubrica/pontuação manual selecionada pelo avaliador (RDN-4 §2.1.1)
    notes?: string;
}

export type EvaluationContextType = "event" | "presentation";

export interface Evaluation {
    id: string;
    contextType: EvaluationContextType; // discrimina Evento vs Apresentação (RDN-4 §2.1)
    formId: string;
    projectId: string; // Project (evento) OU PresentationProject
    formAssignmentId: string; // FormAssignment (evento) OU PresentationFormAssignment
    evaluatorId: string;
    eventId?: string; // obrigatório se contextType === "event"
    presentationId?: string; // obrigatório se contextType === "presentation"
    round: number; // default 1
    answers: EvaluationAnswer[];
    generalFeedback?: string;
    status: EvaluationStatus;
    scheduledAt?: string | null; // snapshot de FormAssignedEvaluator.scheduledAt (só evento)
    lockedAt?: string | null;
    lockedById?: string | null;
    discarded?: boolean;
    finalGrade?: number;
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