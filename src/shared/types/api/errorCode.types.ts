export type ErrorCode =
  | "SESSION_EXPIRED"
  | "UNAUTHORIZED_ROLE"
  | "TOO_MANY_REQUESTS"
  | "USER_NOT_FOUND"
  | "NOT_ORGANIZER"
  | "INSUFFICIENT_EVENT_PERMISSION"
  | "ACCOUNT_INACTIVE"
  // Fluxo de publicação do evento (Fase 1)
  | "EVENT_NOT_READY"
  | "EVENT_HAS_EVALUATIONS"
  | "EVENT_ARCHIVED"
  | "EVENT_SCHEDULE_FAILED"
  // Evento em andamento (Fase 2/3) — encerrar com avaliações abertas exige confirmação (resumo em `error.data`);
  // autosave/submit de avaliação depois que o evento acabou (encerrado/cancelado).
  | "EVENT_HAS_PENDING_EVALUATIONS"
  | "EVENT_ALREADY_FINISHED"
  // Sessões do evento — remover sessão desatualizada que ainda tem itens designados exige confirmação
  // (`error.data.count`); colar quando a sessão de origem foi removida no meio do caminho.
  | "SESSION_HAS_ASSIGNMENTS"
  | "SESSION_SOURCE_NOT_FOUND"
  // Avaliações (Fase 4): por que autosave/submit/gestão foram recusados. Os 409 de edição fecham a página em somente-leitura.
  | "EVALUATION_NOT_EDITABLE"
  | "EVALUATION_DISCARDED"
  | "EVALUATION_LOCKED"
  | "EVALUATION_OUTSIDE_SESSION"
  | "EVENT_NOT_IN_PROGRESS"
  | "EVALUATOR_NOT_EVENT_MEMBER"
  | "EVALUATOR_IS_PROJECT_MEMBER"
  // Nota final no envio (400): `error.data.maxScore` / `error.data.questionIds`.
  | "FINAL_GRADE_REQUIRED"
  | "FINAL_GRADE_OUT_OF_RANGE"
  | "MANUAL_SCORE_PENDING"
  // Gestão (409): transição inválida para o estado atual da avaliação (`error.data.status`).
  | "EVALUATION_ALREADY_TERMINAL"
  | "EVALUATION_ALREADY_LOCKED"
  | "EVALUATION_NOT_LOCKED"
  | "EVALUATION_NOT_REOPENABLE"
  // Revisão do form publicado (edição durante o evento)
  | "FORM_REVISION_CHANGED"
  | "FORM_REVISION_OPEN"
  | "FORM_REVISION_NOT_OPEN"
  | "FORM_REVISION_ALREADY_OPEN"
  | "FORM_REVISION_BLOCKED"
  | "FORM_REVISION_CONFIRM_REMOVALS"
  | "FORM_REVISION_RESCORE_FAILED"
  | "EVALUATION_NOT_DISCARDABLE"
  | "EVALUATION_ALREADY_DISCARDED"
  | "EVALUATION_NOT_DISCARDED"
  | "INVALID_ROUND";
