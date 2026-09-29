// Templates de rota alvo do backend (RDN-4 §3/§4/§8 —
// progress/RDN-4-avaliacoes-e-apresentacoes-backend.md). O domínio
// `evaluations` no backend é hoje um scaffold vazio (RDN-4 §1.1: rotas
// existem, controllers com corpo vazio) — nenhum destes endpoints responde
// ainda. Documentados aqui só pra manter a forma final visível; a
// implementação mock em `services/*.ts` não usa estes templates ainda —
// trocar por eles é o único passo pra ligar a camada de serviço na API real.
export const EVALUATION_ENDPOINTS = {
  LIST: (eventId: string) => `/events/${eventId}/evaluations`,
  GET_BY_ID: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}`,
  AUTOSAVE: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}`, // PATCH
  SUBMIT: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}/submit`,
  NO_SHOW: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}/no-show`,
  LOCK: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}/lock`,
  UNLOCK: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}/unlock`,
  DISCARD: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}/discard`,
  RESTORE_DISCARDED: (eventId: string, id: string) => `/events/${eventId}/evaluations/${id}/restore-discarded`,
  CONSOLIDATED: (eventId: string, projectId: string, formAssignmentId: string) =>
    `/events/${eventId}/projects/${projectId}/form-assignments/${formAssignmentId}/consolidated`,
} as const;
