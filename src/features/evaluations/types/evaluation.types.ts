import { FormQuestionType } from "../../form/types/form-question-config.types";
import { QuestionResponseValue, QuestionScoringData } from "../../form/types/form.response.types";

export type EvaluationStatus =
  | "scheduled"           // Avaliação agendada, ainda fora da janela (evento não é in_progress ou Occurrence não abriu)
  | "available"          // Evento começou, avaliação disponível para iniciar
  | "overdue"            // Atrasada: a sessão do vínculo já terminou sem a avaliação ser iniciada — ainda pode ser respondida até o fim do evento (derivado pelo servidor, nunca gravado)
  | "in_progress"        // Avaliação sendo feita no momento
  | "completed"          // Avaliação concluída e enviada
  | "not_evaluated"      // Avaliação não realizada (evento acabou e não foi feita)
  | "no_show";           // Grupo/projeto não compareceu

// Arquivo enviado numa questão file_upload; a resposta guarda só o `id`. O download usa URL assinada e curta.
export interface EvaluationAttachment {
    id: string;
    questionId: string;
    name: string;
    size: number;
    mimeType: string;
    uploadedAt: string;
}

export interface EvaluationAnswer {
    questionId: string;
    sectionId: string;
    questionType: FormQuestionType;
    answer: QuestionResponseValue; // era string | string[] | number — não cobria grid/boolean
    scoringData?: QuestionScoringData; // rubrica/pontuação manual selecionada pelo avaliador (RDN-4 §2.1.1)
    notes?: string;
}

export type EvaluationContextType = "event" | "presentation";

// Como a nota final nasceu: `calculated` (servidor, pelo scoring) ou `manual` (avaliador digitou — opt-in do
// organizador). `null` = avaliação sem nota (formulário sem nota) — nunca 0 por ausência.
export type EvaluationGradeSource = "calculated" | "manual";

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
    attachments?: EvaluationAttachment[];
    generalFeedback?: string;
    status: EvaluationStatus;
    scheduledAt?: string | null; // snapshot de FormAssignedEvaluator.scheduledAt (só evento)
    lockedAt?: string | null;
    lockedById?: string | null;
    discarded?: boolean;
    discardedAt?: string | null;
    discardedById?: string | null;
    // Só na visão de gestão — o servidor remove da leitura do próprio avaliador.
    discardReason?: string | null;
    finalGrade?: number | null;
    // Snapshot em percentual (0–100) gravado no envio; a consolidação usa ESTE, nunca `finalGrade` cru.
    finalPercentage?: number | null;
    startedLate?: boolean; // iniciada depois do fim da sessão do vínculo (respondida com atraso)
    submittedAt?: string | null; // quando foi enviada; null se não enviada/reaberta (legadas: usar updatedAt)
    gradeSource?: EvaluationGradeSource | null;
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
  finalGrade?: number | null;
  status?: EvaluationStatus;
}