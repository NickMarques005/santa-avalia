import { FormThemeColor } from "@/features/form/types/form-theme.types";
import { FormStatus } from "@/features/form/types/form.types";
import { FormAssignedEvaluator } from "@/features/form/types/form-assigned-evaluator.types";

// Uma linha da listagem event-wide de FormAssignments (GET
// /events/:eventId/form-assignments, ver progress/RDN-3H-event-sessions.md
// §9 item 1) — junta FormAssignment + dados de exibição do Form + do
// Project + a designação de sessão atual, para alimentar a sidebar de
// designação, os banners de alerta e a checagem de conflito de drag com uma
// única fonte de dados (evita N+1 no frontend).
export interface SessionFormAssignmentItem {
  assignmentId: string;
  formId: string;
  formTitle: string;
  formSnapshotUrl?: string;
  formThemeColor?: FormThemeColor;
  formStatus?: FormStatus;
  accessMode: "restricted" | "open";
  openEvaluatorsLimit?: number | null;
  // Se false, a sessão designada (currentSessionId) é só informativa/visual
  // — validação de horário do avaliador cai pro período do evento inteiro.
  restrictedToSessionPeriod: boolean;
  relativeWeight?: number | null;
  gradedEvaluators: FormAssignedEvaluator[];
  projectId: string;
  projectName: string;
  projectAvatarUrl?: string;
  currentSessionId?: string | null; // null = não designado a nenhuma sessão
  // Só no detalhe de 1 vínculo: avaliadores com avaliação iniciada/concluída — não podem ser removidos dele.
  startedEvaluatorIds?: string[];
  // UI-only: cópia local otimista exibida na sessão-alvo enquanto o
  // drag-and-drop ainda não foi confirmado (aguardando mutation ou o
  // diálogo de confirmação de conflito) — nunca vem da API. Ver
  // useSessionAssignmentActions.pendingMoves / SessionsDndProvider.
  isPending?: boolean;
}

// Agrupamento por projeto — derivado client-side a partir de
// SessionFormAssignmentItem[] (não é um fetch separado), usado tanto na
// sidebar quanto dentro de cada coluna de sessão para o header expansível
// de projeto.
export interface SessionAssignableProjectGroup {
  projectId: string;
  projectName: string;
  projectAvatarUrl?: string;
  assignments: SessionFormAssignmentItem[];
}
