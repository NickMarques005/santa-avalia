import type { Occurrence } from "@/shared/types/features/period/period.types";
import type { CompactDefaultUser } from "@/features/user/types/user.types";
import type { ProjectGroupMember } from "@/features/projects/types/project.types";

// Tipos da aba "Geral" do evento em andamento. Tudo aqui é derivável dos
// dados que o backend já entrega pra aba Avaliações (OccurrenceEvaluationGroup
// = sessão → projeto → vínculo form×projeto → avaliador/avaliação) — nenhum
// campo novo em Project/Occurrence/FormAssignment.

// Estado agregado de um projeto DENTRO de uma sessão (só considera os
// vínculos designados a ela, não as avaliações do mesmo projeto em outras
// sessões).
// - unassigned: nenhum vínculo do projeto nesta sessão tem avaliador
// - completed: todas as avaliações (avaliador × vínculo) concluídas
// - in_progress: alguma concluída ou em andamento/pausada
// - pending: nada iniciado
// - open: o que falta são só vínculos abertos que ninguém pegou (não é falha: qualquer avaliador habilitado pode pegar)
export type LiveSessionProjectState = "completed" | "in_progress" | "pending" | "open" | "unassigned";

export interface LiveSessionProjectProgress {
  projectId: string;
  projectName: string;
  imageUrl?: string | null;
  description?: string | null;
  groupMembers?: ProjectGroupMember[];
  // vínculos form×projeto deste projeto designados à sessão
  formAssignmentIds: string[];
  // cada avaliador de cada vínculo conta como 1 avaliação (X/X avaliações)
  totalEvaluations: number;
  completedEvaluations: number;
  // vínculos DESIGNADOS (restritos) sem nenhum avaliador — o aberto vazio não conta aqui
  unassignedFormAssignmentCount: number;
  // vínculos abertos que ninguém pegou; cada um vale 1 avaliação pendente em totalEvaluations
  openAwaitingCount: number;
  state: LiveSessionProjectState;
}

export interface LiveSessionOverview {
  occurrence: Occurrence;
  projects: LiveSessionProjectProgress[];
  totalProjects: number;
  completedProjects: number;
  totalEvaluations: number;
  completedEvaluations: number;
  // projetos com ao menos 1 vínculo sem avaliador nesta sessão
  unassignedProjectCount: number;
  unassignedFormAssignmentCount: number;
}

// Avaliação em andamento agora (Evaluation.status === "in_progress") — o
// backend devolve já resolvido com nomes, sem N+1. lastActivityAt espelha
// Evaluation.updatedAt. Online/ausente NÃO vem aqui: é derivado da presença
// (EventLiveData.onlineMembers / EventPresenceUpdatePayload).
export interface LiveActiveEvaluation {
  evaluationId: string;
  evaluator: CompactDefaultUser;
  projectId: string;
  projectName: string;
  formAssignmentId: string;
  formName: string;
  lastActivityAt: string;
}

export type EventJourneyStepKey = "created" | "published" | "started" | "completed";
export type EventJourneyStepState = "done" | "current" | "upcoming";

export interface EventJourneyStep {
  key: EventJourneyStepKey;
  label: string;
  date: string | null;
  state: EventJourneyStepState;
}
