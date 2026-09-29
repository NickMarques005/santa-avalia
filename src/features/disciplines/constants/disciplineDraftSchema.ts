import { z } from "zod";

const disciplineImageSchema = z
  .object({ url: z.string(), imageId: z.string().nullable() })
  .nullable()
  .optional();

// Snapshot de responsável acadêmico — espelha AcademicResponsible
// (discipline.types.ts). `id`/`username` só vêm de um membro do evento
// selecionado; ausentes quando criado do zero.
// `.nullable()` em id/avatarUrl/username é obrigatório aqui: o backend
// persiste esses campos como `default: null` (ver academicResponsible.schema.ts),
// então um responsável copiado de um template ou de uma disciplina existente
// chega com `null`, não `undefined` — sem `.nullable()` o zodResolver rejeita
// o valor e handleSubmit falha em silêncio (botão "Concluído"/"Criar
// disciplinas" parecia não fazer nada).
export const academicResponsibleSchema = z.object({
  id: z.string().nullable().optional(),
  name: z.string().min(1, "Nome obrigatório").max(150, "Máximo de 150 caracteres"),
  avatarUrl: z.string().nullable().optional(),
  username: z.string().nullable().optional(),
});

// Snapshot dos valores do template no momento em que foi selecionado — usado
// só pra saber se o rascunho ainda é idêntico ao template (mostra o badge de
// cubo) ou já foi editado e virou uma disciplina personalizada. Mesma lógica
// de matchesTemplatePayload no backend (discipline.services.ts).
export const disciplineTemplateSnapshotSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  avatarUrl: z.string().nullable().optional(),
  academicResponsibles: z.array(academicResponsibleSchema),
});
export type DisciplineTemplateSnapshot = z.infer<typeof disciplineTemplateSnapshotSchema>;

// Um "rascunho" de disciplina — mesmo shape usado tanto pro form de edição de
// 1 disciplina existente quanto por item da lista no modo de criação em lote.
export const disciplineDraftSchema = z.object({
  id: z.string(), // id real (edição) ou id temporário gerado no client (criação)
  name: z.string().min(1, "Nome obrigatório").max(100, "Máximo de 100 caracteres"),
  description: z.string().max(500, "Máximo de 500 caracteres").optional(),
  academicResponsibles: z.array(academicResponsibleSchema),
  // mesmo motivo do academicResponsibleSchema acima: templates guardam
  // avatarUrl como `null` por padrão, não `undefined`.
  avatarUrl: z.string().nullable().optional(),
  image: disciplineImageSchema,
  // presente quando o rascunho nasceu de um template selecionado
  templateId: z.string().optional(),
  templateSnapshot: disciplineTemplateSnapshotSchema.optional(),
});
export type DisciplineDraft = z.infer<typeof disciplineDraftSchema>;

/**
 * true quando os campos do rascunho ainda são idênticos ao template
 * escolhido — usada pra decidir se o card mostra o badge de cubo
 * (DisciplineManagementRemovableCard). Editar qualquer campo (ex: clicar em
 * "Configurar disciplina" e mudar algo antes de "Concluído") faz o rascunho
 * deixar de ser "o template" — mesmo critério de matchesTemplatePayload no
 * backend.
 */
export function disciplineDraftMatchesTemplate(draft: DisciplineDraft): boolean {
  const snap = draft.templateSnapshot;
  if (!snap) return false;
  return (
    draft.name === snap.name &&
    (draft.description ?? "") === (snap.description ?? "") &&
    (draft.avatarUrl ?? null) === (snap.avatarUrl ?? null) &&
    JSON.stringify(draft.academicResponsibles ?? []) === JSON.stringify(snap.academicResponsibles ?? [])
  );
}

export const editDisciplineFormSchema = disciplineDraftSchema;
export type EditDisciplineFormValues = DisciplineDraft;

export const createEventDisciplinesBatchSchema = z.object({
  disciplines: z.array(disciplineDraftSchema).min(1, "Adicione ao menos uma disciplina"),
});
export type CreateEventDisciplinesBatchValues = z.infer<typeof createEventDisciplinesBatchSchema>;

export const makeBlankDisciplineDraft = (
  name: string,
  overrides: Partial<DisciplineDraft> = {},
): DisciplineDraft => ({
  id: overrides.id ?? "",
  name,
  description: "",
  academicResponsibles: [],
  avatarUrl: undefined,
  image: null,
  ...overrides,
});
