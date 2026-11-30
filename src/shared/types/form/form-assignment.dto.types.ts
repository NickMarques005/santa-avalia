// form-assignment.dto.types.ts

// Espelha CreateFormAssignmentDto/UpdateFormAssignmentDto reais do backend
// (formAssignment.dto.ts) — gradedEvaluators só aceita userId/scheduledAt,
// name/avatarUrl/role são resolvidos server-side a partir dos membros do
// evento (nunca enviados pelo cliente).
export interface GradedEvaluatorDto {
  userId: string;
  scheduledAt?: string | null;
}

// POST events/:eventId/projects/:projectId/form-assignments
export interface CreateFormAssignmentDto {
  formId: string;
  gradedEvaluators?: GradedEvaluatorDto[];
  accessMode?: "restricted" | "open";
  // Teto de avaliadores num vínculo aberto (1–100; o servidor assume 10 se omitido).
  openEvaluatorsLimit?: number;
  restrictedToSessionPeriod?: boolean;
  relativeWeight?: number | null;
}

// PATCH events/:eventId/form-assignments/:id — sem formId (create-only,
// vínculo form×projeto nunca é reapontado, só criado/removido de novo).
export type UpdateFormAssignmentDto = Partial<
  Omit<CreateFormAssignmentDto, "formId">
>;

// POST events/:eventId/form-assignments/batch — item do lote inclui
// projectId (o create por projeto não precisa, já vem do path param).
export interface CreateFormAssignmentsBulkItemDto extends CreateFormAssignmentDto {
  projectId: string;
}

export interface CreateFormAssignmentsBulkDto {
  items: CreateFormAssignmentsBulkItemDto[];
}
