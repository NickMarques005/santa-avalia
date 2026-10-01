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
  | "EVENT_ALREADY_FINISHED";
