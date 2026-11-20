import { z } from "zod";
import { splitList, type ImportColumn, type ImportIssue, type ImportRecord } from "@shared/lib/csv-import";
import { nameKey } from "@shared/utils/string/nameKey";
import { disciplineDraftSchema } from "@/features/disciplines/constants/disciplineDraftSchema";
import type { CreateEventDisciplineDto } from "@/features/disciplines/services/useCreateEventDiscipline.api";

export const DISCIPLINE_IMPORT_MAX_ROWS = 200; // = CreateManyDisciplinesDto no backend

export const DISCIPLINE_IMPORT_COLUMNS = [
  { key: "name", label: "nome", aliases: ["disciplina", "nome da disciplina", "name"], required: true },
  { key: "description", label: "descricao", aliases: ["descrição", "description"] },
  { key: "responsibles", label: "responsaveis", aliases: ["responsáveis", "responsavel", "responsável", "professores", "professor"] },
] as const satisfies ImportColumn[];

export type DisciplineImportKey = (typeof DISCIPLINE_IMPORT_COLUMNS)[number]["key"];

// mesmas regras do form de disciplina (disciplineDraftSchema) e do DTO do backend
const rowSchema = disciplineDraftSchema.pick({ name: true, description: true, academicResponsibles: true }).extend({
  academicResponsibles: disciplineDraftSchema.shape.academicResponsibles.max(30, "Máximo de 30 responsáveis"),
});

export type DisciplineImportItem = { line: number; payload: CreateEventDisciplineDto };

export type DisciplineImportPreview = {
  items: DisciplineImportItem[];
  issues: ImportIssue[];
};

const zodIssues = (line: number, error: z.ZodError): ImportIssue[] =>
  error.issues.map((issue) => ({ line, level: "error", column: String(issue.path[0] ?? ""), message: issue.message }));

/** Registros do CSV → payloads válidos + problemas por linha. Duplicado (arquivo ou existente) é ignorado com aviso. */
export function prepareDisciplineImport(
  records: ImportRecord<DisciplineImportKey>[],
  existingNames: string[],
): DisciplineImportPreview {
  const issues: ImportIssue[] = [];
  const items: DisciplineImportItem[] = [];
  const existing = new Set(existingNames.map(nameKey));
  const seen = new Map<string, number>();

  for (const { line, values } of records) {
    const parsed = rowSchema.safeParse({
      name: values.name.replace(/\s+/g, " "),
      description: values.description || undefined,
      academicResponsibles: splitList(values.responsibles, /[|;,]/).map((name) => ({ name })),
    });
    if (!parsed.success) {
      issues.push(...zodIssues(line, parsed.error));
      continue;
    }

    const key = nameKey(parsed.data.name);
    if (existing.has(key)) {
      issues.push({ line, level: "warning", column: "name", message: "Já existe uma disciplina com esse nome; será ignorada." });
      continue;
    }
    if (seen.has(key)) {
      issues.push({ line, level: "warning", column: "name", message: `Repetida da linha ${seen.get(key)}; será ignorada.` });
      continue;
    }
    seen.set(key, line);
    const { name, description, academicResponsibles } = parsed.data;
    items.push({
      line,
      payload: { name, description, academicResponsibles: academicResponsibles.map((r) => ({ name: r.name })) },
    });
  }

  if (items.length > DISCIPLINE_IMPORT_MAX_ROWS) {
    for (const { line } of items.splice(DISCIPLINE_IMPORT_MAX_ROWS)) {
      issues.push({ line, level: "error", message: `Limite de ${DISCIPLINE_IMPORT_MAX_ROWS} disciplinas por importação.` });
    }
  }

  return { items, issues };
}
