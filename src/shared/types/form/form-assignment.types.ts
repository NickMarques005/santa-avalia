import { FormAssignedEvaluator } from "./form-assigned-evaluator.types";

export interface FormAssignment {
  id: string;
  formId: string;       // qual formulário (o "molde")
  projectId: string;    // qual projeto está sendo avaliado
  eventId: string;
  gradedEvaluators: FormAssignedEvaluator[]; // quem avalia ESSE vínculo específico, com horário individual
  accessMode: "restricted" | "open";         // acesso restrito para avaliadores selecionados ou aberto para qualquer um usar
  // Teto de avaliadores (designados + os que se adicionam) quando aberto. Ausente = padrão do servidor (10).
  openEvaluatorsLimit?: number | null;
  // Só aberto: quando a gestão encerrou as vagas (ninguém novo pega a avaliação). Ausente/null = aceitando.
  openClosedAt?: string | null;
  // Só aberto, no live: vagas já ocupadas. Na visão de quem não gerencia as linhas dos outros não vêm, então
  // `evaluators.length` não serve para saber se ainda há vaga.
  openTakenCount?: number | null;
  // Se false, a sessão designada a este vínculo (se houver) é só
  // informativa/visual — o horário do avaliador pode ser validado contra o
  // período do evento inteiro, não só a janela da sessão. Default true.
  restrictedToSessionPeriod: boolean;
  // Peso relativo (0-100) deste form dentro do projeto — soma de todos os
  // FormAssignment de um projeto deve ser 100 se algum estiver definido
  // (validado no backend só na hora de publicar o projeto, Fase C).
  relativeWeight?: number | null;
  createdAt: string;
  updatedAt?: string;
}