import { LuLink, LuUnlink } from "react-icons/lu";
import { ResourceOverviewItem } from "@/features/events/types/edit/resource/resource-overview.types";
import { UnifiedResourceEntry } from "../services/useListEventResources.api";
import { getFormLockReason, getProjectLockReason } from "@/features/events/helpers/resourceLockReasons.helper";
import { getProjectStatusBadge } from "../../EditProjectResourcePage/constants/projectStatusBadge.config";
import { getFormStatusBadge } from "../../EditFormResourcePage/constants/formBadge.config";
import { toBaseEvaluationItem } from "@/features/evaluations/helpers/evaluationListMapper.helpers";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { getEvaluationFlagBadges, getEvaluationStatusBadge } from "../../EditEvaluationResourcePage/constants/evaluationStatusBadge.config";
import { REPORT_ORIGIN_BADGE } from "../../EditReportResourcePage/constants/reportOrigin.config";
import { REPORT_FORMAT_CONFIG } from "../../EditReportResourcePage/constants/reportFormat.config";
import { getReportOrigin } from "../../EditReportResourcePage/helpers/getReportOrigin.helper";

const plural = (count: number, singular: string, pluralForm: string) => (count === 1 ? singular : pluralForm);

// ResourceOverviewItem.updatedAt é obrigatório (string) por decisão
// deliberada (ver comentário no tipo) — updatedAt/createdAt são opcionais em
// WithAudit, então o fallback final garante um valor sempre presente.
const resolveUpdatedAt = (updatedAt?: string, createdAt?: string): string =>
  updatedAt ?? createdAt ?? new Date().toISOString();

export function mapUnifiedResourceToOverviewItem(entry: UnifiedResourceEntry): ResourceOverviewItem {
  if (entry.kind === "project") {
    const p = entry.item;
    // `disciplineIds` é o que a listagem do backend manda de fato (`disciplineCount` nunca foi calculado lá, e
    // `compactDisciplines` só vem sob `?include=`, que esta listagem não pede) — daí a ordem.
    const disciplinesCount = p.disciplineIds?.length ?? p.disciplineCount ?? 0;
    const leaderFirstName = p.groupMembers[0]?.name.split(" ")[0] ?? "—";
    // Mesma fonte da página de Projetos: Rascunho / Publicado / Agendado (publicado + sessão designada).
    const statusBadge = getProjectStatusBadge(p);

    return {
      id: p.id,
      kind: "project",
      name: p.name,
      description: p.description ?? undefined,
      avatarUrl: p.avatarUrl,
      typeLabel: "Projeto",
      statusLabel: statusBadge.label,
      statusVariant: statusBadge.variant,
      statusIcon: statusBadge.icon,
      infoText: `Equipe ${leaderFirstName} • ${disciplinesCount} ${plural(disciplinesCount, "disciplina", "disciplinas")}`,
      updatedAt: resolveUpdatedAt(p.updatedAt, p.createdAt),
      primaryActionLabel: "Abrir",
      deleteBlockedReason: getProjectLockReason(p, "delete"),
    };
  }

  if (entry.kind === "discipline") {
    const d = entry.item;
    const projectsCount = d.projectsCount ?? 0;
    const isLinked = projectsCount > 0;
    return {
      id: d.id,
      kind: "discipline",
      name: d.name,
      description: d.description,
      avatarUrl: d.avatarUrl,
      typeLabel: "Disciplina",
      // Mesmo vocabulário da página de Disciplinas ("Sem vínculo" = warning).
      statusLabel: isLinked ? "Com vínculo" : "Sem vínculo",
      statusVariant: isLinked ? "success" : "warning",
      statusIcon: isLinked ? LuLink : LuUnlink,
      infoText: `${
        isLinked
          ? `${projectsCount} ${plural(projectsCount, "projeto vinculado", "projetos vinculados")}`
          : "Nenhum projeto vinculado"
      }${d.academicResponsibles?.[0] ? ` • ${d.academicResponsibles[0].name}` : ""}`,
      updatedAt: resolveUpdatedAt(d.updatedAt, d.createdAt),
      primaryActionLabel: "Ver projetos",
    };
  }

  if (entry.kind === "evaluation") {
    const e = toBaseEvaluationItem(entry.item);
    const statusBadge = getEvaluationStatusBadge(e.status);
    const flags = getEvaluationFlagBadges(e).map((badge) => badge.label.toLowerCase());
    return {
      id: e.id,
      kind: "evaluation",
      name: e.projectName,
      description: e.title,
      avatarUrl: e.projectImageUrl ?? undefined,
      typeLabel: "Avaliação",
      statusLabel: statusBadge.label,
      statusVariant: statusBadge.variant,
      statusIcon: statusBadge.icon,
      infoText: [e.evaluator.name, ...flags].join(" • "),
      updatedAt: e.updatedAt,
      primaryActionLabel: "Ver avaliação",
      manageable: false,
      deleteBlockedReason: "Avaliações são geridas na aba Avaliações.",
    };
  }

  if (entry.kind === "report") {
    const r = entry.item;
    const origin = REPORT_ORIGIN_BADGE[getReportOrigin(r)];
    return {
      id: r.id,
      kind: "report",
      name: r.title,
      description: r.description ?? undefined,
      typeLabel: "Relatório",
      statusLabel: origin.label,
      statusVariant: origin.variant,
      statusIcon: origin.icon,
      infoText: [TYPE_CONFIG[r.type].label, REPORT_FORMAT_CONFIG[r.format].label, formatReportFileSize(r.fileSizeKb)].join(" • "),
      updatedAt: resolveUpdatedAt(r.updatedAt, r.createdAt),
      primaryActionLabel: "Abrir",
      secondaryActionLabel: "Baixar",
      manageable: false,
      deleteBlockedReason: "Relatórios são geridos na aba Relatórios.",
    };
  }

  const f = entry.item;
  const formBadge = getFormStatusBadge(f.status);
  return {
    id: f.id,
    kind: "form",
    name: f.title,
    description: f.description,
    avatarUrl: f.formSnapshotUrl,
    typeLabel: "Form",
    statusLabel: formBadge.label,
    statusVariant: formBadge.variant,
    statusIcon: formBadge.icon,
    infoText: `${f.responsesCount ?? 0} ${plural(f.responsesCount ?? 0, "resposta", "respostas")}`,
    updatedAt: resolveUpdatedAt(f.updatedAt, f.createdAt),
    primaryActionLabel: f.status === "draft" ? "Editar" : "Abrir",
    deleteBlockedReason: getFormLockReason(f, "delete"),
  };
}

export default mapUnifiedResourceToOverviewItem;
