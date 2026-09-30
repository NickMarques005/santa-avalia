import { ProjectStatus } from "@/features/projects/types/project.types";
import {
  ResourceBadgeVariant,
  ResourceOverviewItem,
} from "@/features/events/types/edit/resource/resource-overview.types";
import { UnifiedResourceEntry } from "../services/useListEventResources.api";
import { getFormLockReason, getProjectLockReason } from "@/features/events/helpers/resourceLockReasons.helper";

// Label/variant do status de FASE do projeto (só se aplica a publicados —
// rascunho não tem "fase"). Mesmo mapa que existia em eventResourcesMockData
// (projectToOverviewItem), portado aqui pra rodar sobre dado real.
const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  scheduled: "Agendado",
  in_progress: "Em andamento",
  incomplete: "Incompleto",
  presented: "Apresentado",
  not_presented: "Não apresentado",
};

const PROJECT_STATUS_VARIANT: Record<ProjectStatus, ResourceBadgeVariant> = {
  scheduled: "neutral",
  in_progress: "warning",
  incomplete: "warning",
  presented: "success",
  not_presented: "danger",
};

// ResourceOverviewItem.updatedAt é obrigatório (string) por decisão
// deliberada (ver comentário no tipo) — updatedAt/createdAt são opcionais em
// WithAudit, então o fallback final garante um valor sempre presente.
const resolveUpdatedAt = (updatedAt?: string, createdAt?: string): string =>
  updatedAt ?? createdAt ?? new Date().toISOString();

export function mapUnifiedResourceToOverviewItem(entry: UnifiedResourceEntry): ResourceOverviewItem {
  if (entry.kind === "project") {
    const p = entry.item;
    const disciplinesCount = p.disciplineCount ?? p.compactDisciplines?.length ?? 0;
    const leaderFirstName = p.groupMembers[0]?.name.split(" ")[0] ?? "—";

    const statusLabel = !p.isPublished
      ? "Rascunho"
      : p.status
        ? PROJECT_STATUS_LABEL[p.status]
        : "Agendado";
    const statusVariant: ResourceBadgeVariant = !p.isPublished
      ? "neutral"
      : p.status
        ? PROJECT_STATUS_VARIANT[p.status]
        : "neutral";

    return {
      id: p.id,
      kind: "project",
      name: p.name,
      description: p.description ?? undefined,
      avatarUrl: p.avatarUrl,
      typeLabel: "Projeto",
      statusLabel,
      statusVariant,
      infoText: `Equipe ${leaderFirstName} • ${disciplinesCount} disciplina${disciplinesCount === 1 ? "" : "s"}`,
      updatedAt: resolveUpdatedAt(p.updatedAt, p.createdAt),
      primaryActionLabel: "Abrir",
      deleteBlockedReason: getProjectLockReason(p, "delete"),
    };
  }

  if (entry.kind === "discipline") {
    const d = entry.item;
    return {
      id: d.id,
      kind: "discipline",
      name: d.name,
      description: d.description,
      avatarUrl: d.avatarUrl,
      typeLabel: "Disciplina",
      infoText: `${d.projectsCount} projetos vinculados${
        d.academicResponsibles[0] ? ` • ${d.academicResponsibles[0].name}` : ""
      }`,
      updatedAt: resolveUpdatedAt(d.updatedAt, d.createdAt),
      primaryActionLabel: "Ver projetos",
    };
  }

  const f = entry.item;
  return {
    id: f.id,
    kind: "form",
    name: f.title,
    description: f.description,
    avatarUrl: f.formSnapshotUrl,
    typeLabel: "Form",
    statusLabel: f.status === "published" ? "Ativo" : f.status === "draft" ? "Rascunho" : "Arquivado",
    statusVariant: f.status === "published" ? "success" : f.status === "draft" ? "neutral" : "danger",
    infoText: `${f.responsesCount ?? 0} respostas`,
    updatedAt: resolveUpdatedAt(f.updatedAt, f.createdAt),
    primaryActionLabel: f.status === "published" ? "Abrir" : "Editar",
    deleteBlockedReason: getFormLockReason(f, "delete"),
  };
}

export default mapUnifiedResourceToOverviewItem;
