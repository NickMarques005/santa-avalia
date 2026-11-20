import { z } from "zod";
import { splitList, type ImportColumn, type ImportIssue, type ImportRecord } from "@shared/lib/csv-import";
import { nameKey } from "@shared/utils/string/nameKey";
import { projectGroupMemberSchema } from "@/features/projects/constants/projectFieldsSchema";

export const PROJECT_IMPORT_MAX_PROJECTS = 500; // = ImportProjectsDto no backend
const MAX_MEMBERS = 100;
const MAX_DISCIPLINES = 30;

export const PROJECT_IMPORT_COLUMNS = [
  { key: "project", label: "projeto", aliases: ["nome do projeto", "projeto nome", "titulo", "título", "project"], required: true },
  { key: "description", label: "descricao", aliases: ["descrição", "description"] },
  { key: "disciplines", label: "disciplinas", aliases: ["disciplina"] },
  { key: "member", label: "membro", aliases: ["nome do membro", "aluno", "aluna", "integrante", "estudante", "nome"] },
  { key: "email", label: "email", aliases: ["e-mail", "email do membro"] },
  { key: "ra", label: "ra", aliases: ["matricula", "matrícula", "registro academico", "registro acadêmico"] },
  { key: "leader", label: "lider", aliases: ["líder", "lider do grupo", "líder do grupo"] },
] as const satisfies ImportColumn[];

export type ProjectImportKey = (typeof PROJECT_IMPORT_COLUMNS)[number]["key"];

/** Evento: regras do CreateProjectDto; apresentação: do CreatePresentationProjectDto (nome 2–120, membros opcionais). */
export type ProjectImportTarget = "event" | "presentation";

const NAME_RULES: Record<ProjectImportTarget, { min: number; max: number }> = {
  event: { min: 1, max: 150 },
  presentation: { min: 2, max: 120 },
};

const memberSchema = projectGroupMemberSchema.pick({ name: true, email: true, ra: true });
const descriptionSchema = z.string().max(1000, "Descrição: máximo de 1000 caracteres");
const disciplineNameSchema = z.string().max(100, "Nome de disciplina: máximo de 100 caracteres");

const TRUTHY = new Set(["sim", "s", "x", "1", "true", "yes", "y", "lider"]);

/** Corpo de POST …/projects/batch (evento e apresentação). */
export type ImportProjectItem = {
  name: string;
  description?: string;
  groupMembers: { name: string; email: string | null; ra: string | null; isLeader: boolean }[];
  disciplineNames?: string[];
};

export type ProjectImportItem = { lines: number[]; payload: ImportProjectItem };

export type ProjectImportPreview = {
  projects: ProjectImportItem[];
  issues: ImportIssue[];
  /** citadas nos projetos válidos e ainda inexistentes — o servidor cria */
  newDisciplines: string[];
};

type Group = {
  lines: number[];
  name: string;
  description: string;
  disciplines: string[];
  descriptionLine: number;
  disciplinesLine: number;
  members: ImportProjectItem["groupMembers"];
  memberKeys: Set<string>;
};

export function prepareProjectImport(
  records: ImportRecord<ProjectImportKey>[],
  opts: { target: ProjectImportTarget; existingProjectNames: string[]; existingDisciplineNames: string[] },
): ProjectImportPreview {
  const issues: ImportIssue[] = [];
  const error = (line: number, message: string, column?: string) => issues.push({ line, level: "error", message, column });
  const warn = (line: number, message: string, column?: string) => issues.push({ line, level: "warning", message, column });
  const rule = NAME_RULES[opts.target];
  const groups = new Map<string, Group>();
  const badLines = new Set<number>();

  for (const { line, values } of records) {
    const errorsBefore = issues.length;
    const name = values.project.replace(/\s+/g, " ");

    if (name.length < rule.min) error(line, name ? `Nome do projeto: mínimo de ${rule.min} caracteres` : "Nome do projeto obrigatório", "project");
    else if (name.length > rule.max) error(line, `Nome do projeto: máximo de ${rule.max} caracteres`, "project");

    const description = descriptionSchema.safeParse(values.description);
    if (!description.success) error(line, description.error.issues[0].message, "description");

    const disciplines = splitList(values.disciplines);
    for (const d of disciplines) {
      const parsed = disciplineNameSchema.safeParse(d);
      if (!parsed.success) error(line, parsed.error.issues[0].message, "disciplines");
    }

    let member: ImportProjectItem["groupMembers"][number] | null = null;
    if (values.member) {
      const parsed = memberSchema.safeParse({ name: values.member, email: values.email, ra: values.ra || null });
      if (parsed.success) {
        member = {
          name: parsed.data.name.replace(/\s+/g, " "),
          email: parsed.data.email || null,
          ra: parsed.data.ra || null,
          isLeader: TRUTHY.has(nameKey(values.leader)),
        };
      } else {
        for (const issue of parsed.error.issues) error(line, `Membro: ${issue.message}`, String(issue.path[0] ?? "member"));
      }
    } else if (values.email || values.ra || TRUTHY.has(nameKey(values.leader))) {
      error(line, "Preencha o nome do membro (email/RA/líder sem nome).", "member");
    }

    if (issues.length > errorsBefore) badLines.add(line);
    if (!name) continue;

    const key = nameKey(name);
    let group = groups.get(key);
    if (!group) {
      group = {
        lines: [],
        name,
        description: values.description,
        disciplines,
        descriptionLine: line,
        disciplinesLine: line,
        members: [],
        memberKeys: new Set(),
      };
      groups.set(key, group);
    } else {
      // campos do projeto valem da primeira linha que os preencheu
      if (values.description && !group.description) Object.assign(group, { description: values.description, descriptionLine: line });
      else if (values.description && values.description !== group.description) {
        warn(line, `Descrição diferente da linha ${group.descriptionLine}; vale a da linha ${group.descriptionLine}.`, "description");
      }
      if (disciplines.length && !group.disciplines.length) Object.assign(group, { disciplines, disciplinesLine: line });
      else if (disciplines.length && disciplines.map(nameKey).join("|") !== group.disciplines.map(nameKey).join("|")) {
        warn(line, `Disciplinas diferentes da linha ${group.disciplinesLine}; valem as da linha ${group.disciplinesLine}.`, "disciplines");
      }
    }
    group.lines.push(line);

    if (member) {
      const memberKey = [nameKey(member.name), member.email?.toLowerCase() ?? "", member.ra ?? ""].join("|");
      if (group.memberKeys.has(memberKey)) warn(line, "Membro repetido no projeto; será ignorado.", "member");
      else {
        group.memberKeys.add(memberKey);
        if (member.isLeader && group.members.some((m) => m.isLeader)) {
          warn(line, "O projeto já tem um líder; este membro entra sem liderança.", "leader");
          member.isLeader = false;
        }
        group.members.push(member);
      }
    }
  }

  const existingProjects = new Set(opts.existingProjectNames.map(nameKey));
  const projects: ProjectImportItem[] = [];

  for (const [key, group] of groups) {
    const badLine = group.lines.find((l) => badLines.has(l));
    if (badLine !== undefined) {
      // o projeto sai inteiro: todas as linhas dele vão juntas para o CSV de erros
      for (const l of group.lines) if (!badLines.has(l)) error(l, `Projeto não importado: corrija a linha ${badLine}.`);
      continue;
    }

    const groupErrors: string[] = [];
    if (opts.target === "event" && group.members.length === 0) groupErrors.push("Projeto sem membros: inclua ao menos uma linha com o nome do membro.");
    if (group.members.length > MAX_MEMBERS) groupErrors.push(`Máximo de ${MAX_MEMBERS} membros por projeto.`);
    const disciplineNames = uniqueByKey(group.disciplines);
    if (disciplineNames.length > MAX_DISCIPLINES) groupErrors.push(`Máximo de ${MAX_DISCIPLINES} disciplinas por projeto.`);
    if (groupErrors.length) {
      for (const l of group.lines) for (const message of groupErrors) error(l, message);
      continue;
    }

    if (existingProjects.has(key)) {
      for (const l of group.lines) warn(l, "Já existe um projeto com esse nome; será ignorado.", "project");
      continue;
    }

    projects.push({
      lines: group.lines,
      payload: {
        name: group.name,
        description: group.description || undefined,
        groupMembers: group.members,
        disciplineNames: disciplineNames.length ? disciplineNames : undefined,
      },
    });
  }

  if (projects.length > PROJECT_IMPORT_MAX_PROJECTS) {
    for (const { lines } of projects.splice(PROJECT_IMPORT_MAX_PROJECTS)) {
      for (const l of lines) error(l, `Limite de ${PROJECT_IMPORT_MAX_PROJECTS} projetos por importação.`);
    }
  }

  const existingDisciplines = new Set(opts.existingDisciplineNames.map(nameKey));
  const newDisciplines = uniqueByKey(projects.flatMap((p) => p.payload.disciplineNames ?? [])).filter(
    (d) => !existingDisciplines.has(nameKey(d)),
  );

  issues.sort((a, b) => a.line - b.line);
  return { projects, issues, newDisciplines };
}

function uniqueByKey(names: string[]) {
  const seen = new Set<string>();
  return names.filter((n) => {
    const key = nameKey(n);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
