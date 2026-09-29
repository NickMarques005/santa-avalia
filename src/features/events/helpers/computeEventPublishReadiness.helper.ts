import type { SessionFormAssignmentItem } from "@/features/events/types/edit/session/session-assignable-item.types";
import type { FormStatus } from "@/features/form/types/form.types";
import { getUnassignedFormAssignments } from "@/features/events/helpers/getUnassignedFormAssignments.helper";

type SessionMode = "assigned" | "free";

export interface EventProjectPublishSummary {
  id: string;
  name: string;
  hasAnyAssignment: boolean;
  isPublished: boolean;
}

export type EventPublishReadinessCheckKey =
  | "projects_have_forms"
  | "forms_published"
  | "weights_sum_100"
  | "all_projects_published"
  | "sessions_assigned";

export interface EventPublishReadinessCheck {
  key: EventPublishReadinessCheckKey;
  label: string;
  satisfied: boolean;
  detail?: string;
}

export interface EventPublishReadiness {
  canPublish: boolean;
  reasons: string[];
  // Mesmos sinais de `reasons`, só que estruturados (label fixo + satisfied)
  // pra alimentar UI de checklist (ex.: popover de "setup do evento") sem
  // fazer parsing de string. `percent` é satisfied/total — 100 quando não
  // há nenhum check aplicável (ex.: sessionMode "free" com tudo ok).
  checks: EventPublishReadinessCheck[];
  percent: number;
}

// Agregação event-wide dos mesmos 3 sinais de computeProjectPublishReadiness
// (RDN de Projetos seção 2) + "todo projeto publicado" (isPublished é uma
// ação própria do organizador, não só a consequência das regras acima) + a
// regra de sessão "designada" do RDN de Sessões
// (progress/RDN-3H-event-sessions.md) — sem endpoint de publish no backend
// ainda (ver usePublishEventService), então isso é só o gate client-side
// consumido por useEventManagementPermissions/EditEventPublicationContext.
// Reaproveita os dados já buscados
// event-wide (useListAllEventFormAssignments) em vez de 1 fetch de
// FormAssignments por projeto — mesmo raciocínio de useProjectAttentionItems.
//
// Limitação conhecida: a listagem event-wide de FormAssignments
// (SessionFormAssignmentItem) não traz gradedEvaluators, só accessMode —
// então "vínculo restrito sem avaliador" não é checado aqui pra não exigir
// 1 fetch por projeto. Esse sinal já é bloqueado no ponto de origem
// (useEditFormAssignmentBehavior não deixa salvar) e no publish de cada
// projeto individual (computeProjectPublishReadiness).
export function computeEventPublishReadiness(
  projects: EventProjectPublishSummary[],
  assignments: SessionFormAssignmentItem[],
  formStatusById: Map<string, FormStatus>,
  sessionMode: SessionMode,
): EventPublishReadiness {
  const reasons: string[] = [];
  const checks: EventPublishReadinessCheck[] = [];

  const projectsWithoutForm = projects.filter((p) => !p.hasAnyAssignment);
  const projectsHaveFormsDetail =
    projectsWithoutForm.length > 0
      ? projectsWithoutForm.length === 1
        ? "1 projeto sem nenhum formulário vinculado."
        : `${projectsWithoutForm.length} projetos sem nenhum formulário vinculado.`
      : undefined;
  if (projectsHaveFormsDetail) reasons.push(projectsHaveFormsDetail);
  checks.push({
    key: "projects_have_forms",
    label: "Todos os projetos têm ao menos um formulário vinculado",
    satisfied: !projectsHaveFormsDetail,
    detail: projectsHaveFormsDetail,
  });

  const hasUnpublishedForm = assignments.some(
    (a) => formStatusById.get(a.formId) !== "published",
  );
  const formsPublishedDetail = hasUnpublishedForm
    ? "Há formulário vinculado que ainda não foi publicado."
    : undefined;
  if (formsPublishedDetail) reasons.push(formsPublishedDetail);
  checks.push({
    key: "forms_published",
    label: "Todos os formulários vinculados estão publicados",
    satisfied: !formsPublishedDetail,
    detail: formsPublishedDetail,
  });

  const weightByProject = new Map<string, number>();
  for (const a of assignments) {
    if (a.relativeWeight == null) continue;
    weightByProject.set(a.projectId, (weightByProject.get(a.projectId) ?? 0) + a.relativeWeight);
  }
  const hasBadWeightSum = Array.from(weightByProject.values()).some(
    (sum) => Math.abs(sum - 100) > 0.001,
  );
  const weightsSum100Detail = hasBadWeightSum
    ? "Há projeto cuja soma dos pesos relativos não fecha em 100."
    : undefined;
  if (weightsSum100Detail) reasons.push(weightsSum100Detail);
  checks.push({
    key: "weights_sum_100",
    label: "Os pesos relativos de avaliação somam 100% em cada projeto",
    satisfied: !weightsSum100Detail,
    detail: weightsSum100Detail,
  });

  // Projeto publicado é uma ação própria (trava a configuração — ver
  // ProjectBase.isPublished), não só a consequência de satisfazer as regras
  // acima: um projeto pode cumprir tudo e ainda não ter sido publicado pelo
  // organizador. O evento só pode ir ao ar com todo mundo publicado.
  const unpublishedProjects = projects.filter((p) => !p.isPublished);
  const allProjectsPublishedDetail =
    unpublishedProjects.length > 0
      ? unpublishedProjects.length === 1
        ? "1 projeto ainda não foi publicado."
        : `${unpublishedProjects.length} projetos ainda não foram publicados.`
      : undefined;
  if (allProjectsPublishedDetail) reasons.push(allProjectsPublishedDetail);
  checks.push({
    key: "all_projects_published",
    label: "Todos os projetos estão publicados",
    satisfied: !allProjectsPublishedDetail,
    detail: allProjectsPublishedDetail,
  });

  // RDN de Sessões: modo "designada" exige toda vinculação form×projeto
  // designada a alguma sessão antes de publicar (mesma condição do banner
  // em SessionsAlertBanners/useSessionsPageData — única fonte de verdade).
  // Só entra na lista de checks quando aplicável (modo "free" não tem essa
  // exigência) — igual ao comportamento anterior com `reasons`.
  if (sessionMode === "assigned") {
    const unassignedCount = getUnassignedFormAssignments(assignments).length;
    const sessionsAssignedDetail =
      unassignedCount > 0
        ? unassignedCount === 1
          ? "1 vínculo de formulário×projeto ainda não foi designado a nenhuma sessão."
          : `${unassignedCount} vínculos de formulário×projeto ainda não foram designados a nenhuma sessão.`
        : undefined;
    if (sessionsAssignedDetail) reasons.push(sessionsAssignedDetail);
    checks.push({
      key: "sessions_assigned",
      label: "Todos os vínculos formulário×projeto estão designados a uma sessão",
      satisfied: !sessionsAssignedDetail,
      detail: sessionsAssignedDetail,
    });
  }

  const satisfiedCount = checks.filter((c) => c.satisfied).length;
  const percent = checks.length === 0 ? 100 : Math.round((satisfiedCount / checks.length) * 100);

  return { canPublish: reasons.length === 0, reasons, checks, percent };
}

export default computeEventPublishReadiness;
