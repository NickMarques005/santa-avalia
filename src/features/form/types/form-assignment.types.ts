import { FormAssignedEvaluator } from "./form-assigned-evaluator.types";

export interface FormAssignment {
  id: string;
  formId: string;       // qual formulário (o "molde")
  projectId: string;    // qual projeto está sendo avaliado
  eventId: string;
  gradedEvaluators: FormAssignedEvaluator[]; // quem avalia ESSE vínculo específico, com horário individual
  accessMode: "restricted" | "open";         // acesso restrito para avaliadores selecionados ou aberto para qualquer um usar
  createdAt: string;
  updatedAt?: string;
}