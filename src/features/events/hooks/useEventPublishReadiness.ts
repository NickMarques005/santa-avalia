import { useCallback, useEffect, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  eventPublishReadinessKey,
  useGetEventPublishReadiness,
} from "@/features/events/services/useGetEventPublishReadiness.api";
import type {
  EventPublishReadinessCheck,
  EventPublishReadinessData,
  EventPublishSchedule,
  EventReadinessCode,
  EventReadinessIssue,
} from "@/features/events/types/event.readiness.types";

export interface UseEventPublishReadinessParams {
  eventId: string | null;
  sessionMode: "assigned" | "free";
  enabled?: boolean;
}

export interface EventPublishReadiness {
  canPublish: boolean;
  /** Mensagens dos blockers (mesma ordem do backend). */
  reasons: string[];
  blockers: EventReadinessIssue[];
  warnings: EventReadinessIssue[];
  /** Checklist do popover de setup; `percent` = requisitos atendidos / total. */
  checks: EventPublishReadinessCheck[];
  percent: number;
  schedule: EventPublishSchedule | null;
  timezone: string | null;
  isLoading: boolean;
  /** O backend já respondeu — só então `checks`/`percent` refletem o estado real do evento. */
  isReady: boolean;
  /** Recalcula no backend e devolve o resultado fresco (ou null se a consulta falhar). */
  refresh: () => Promise<EventPublishReadinessData | null>;
}

interface ChecklistGroup {
  key: string;
  label: string;
  codes: readonly EventReadinessCode[];
  /** Só entra no checklist quando o modo de sessão exige (mesma regra do backend). */
  onlyWhenSessionAssigned?: boolean;
  /**
   * Pré-requisito para o requisito poder ser avaliado. "Nenhum blocker" só significa "atendido" se
   * existe o que checar — sem isso a lista inteira aparece OK num evento vazio.
   */
  needs?: ChecklistNeed;
}

type ChecklistNeed = "projects" | "assignments" | "sessions" | "linkage";

// Requisitos em ordem de setup. Os textos são os mesmos do checklist antigo (client-side) — a
// diferença é que o "atendido" agora vem do backend (único lugar que decide se dá para publicar).
const CHECKLIST: readonly ChecklistGroup[] = [
  {
    key: "period",
    label: "Período do evento definido e no futuro",
    codes: ["period_missing", "period_invalid", "period_ended"],
  },
  { key: "projects", label: "O evento tem ao menos um projeto", codes: ["no_projects"] },
  {
    key: "projects_have_forms",
    label: "Todos os projetos têm ao menos um formulário vinculado",
    codes: ["project_without_form"],
    needs: "projects",
  },
  {
    key: "forms_published",
    label: "Todos os formulários vinculados estão publicados",
    codes: ["form_not_published"],
    needs: "linkage",
  },
  {
    key: "all_projects_published",
    label: "Todos os projetos estão publicados",
    codes: ["project_not_published"],
    needs: "projects",
  },
  {
    key: "weights_sum_100",
    label: "Os pesos relativos de avaliação somam 100% em cada projeto",
    codes: ["weights_not_100"],
    needs: "linkage",
  },
  {
    key: "sessions_assigned",
    label: "Todos os vínculos restritos ao período da sessão estão designados a uma sessão",
    codes: ["sessions_unassigned"],
    onlyWhenSessionAssigned: true,
    needs: "linkage",
  },
  {
    key: "sessions_up_to_date",
    label: "Nenhuma sessão desatualizada com formulários designados",
    codes: ["sessions_orphaned_assigned"],
    needs: "sessions",
  },
  {
    key: "evaluators",
    label: "Há avaliadores atribuídos, nenhum vínculo restrito está sem avaliador e ninguém avalia o próprio grupo",
    codes: ["no_evaluators", "restricted_without_evaluator", "evaluator_is_project_member"],
    needs: "linkage",
  },
  {
    key: "evaluator_schedules",
    label: "Horários dos avaliadores dentro do período da sessão (ou do evento)",
    codes: ["evaluator_schedule_outside_session", "evaluator_schedule_outside_period"],
    needs: "linkage",
  },
];

const NEED_DETAIL: Record<ChecklistNeed, string> = {
  projects: "Adicione projetos ao evento primeiro.",
  assignments: "Vincule formulários aos projetos primeiro.",
  sessions: "O evento ainda não tem sessões — defina o período primeiro.",
  linkage: "Há projetos sem formulário vinculado — não dá para conferir isto antes de vincular formulários a todos os projetos.",
};

const EMPTY: EventReadinessIssue[] = [];

// Recursos cujas listas/vínculos alimentam os requisitos do checklist (projetos, formulários,
// vínculos, sessões, membros). Período/info têm o próprio caminho (socket "info").
const READINESS_RESOURCE_KEYS: ReadonlySet<unknown> = new Set([
  "projects",
  "forms",
  "form-assignments",
  "sessions",
  "members",
]);

// Prontidão de publicação vinda do BACKEND (GET /events/:id/publish-readiness) — antes era uma cópia
// client-side das regras, sujeita a divergir do que o publish realmente exigia. Aqui só se traduz o
// resultado para o que o header, o popover e a página de Gestão já consomem.
export function useEventPublishReadiness({
  eventId,
  sessionMode,
  enabled = true,
}: UseEventPublishReadinessParams): EventPublishReadiness {
  const query = useGetEventPublishReadiness({ id: eventId, enabled });
  const { refetch } = query;
  const queryClient = useQueryClient();

  // A checklist precisa acompanhar QUALQUER mudança nos recursos do evento na hora — inclusive as
  // feitas por mim, sem depender de o socket entregar o eco. Toda mutation/socket que mexe em
  // projetos/forms/vínculos/sessões/membros invalida a lista correspondente; escutar essa invalidação
  // aqui (em vez de cada mutation lembrar de invalidar a prontidão) cobre todos os caminhos. O
  // debounce junta rajadas (publicação/vínculo em lote) em uma única consulta.
  useEffect(() => {
    if (!eventId || !enabled) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = queryClient.getQueryCache().subscribe((event) => {
      if (event.type !== "updated" || event.action.type !== "invalidate") return;
      const [scope, id, resource] = event.query.queryKey;
      if (scope !== "events" || id !== eventId || !READINESS_RESOURCE_KEYS.has(resource)) return;

      clearTimeout(timer);
      timer = setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: eventPublishReadinessKey(eventId) });
      }, 250);
    });

    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, [queryClient, eventId, enabled]);
  const data = query.data?.data ?? null;

  const { blockers, warnings } = useMemo(() => {
    const issues = data?.issues ?? EMPTY;
    return {
      blockers: issues.filter((i) => i.severity === "blocker"),
      warnings: issues.filter((i) => i.severity === "warning"),
    };
  }, [data]);

  const errorMessage = query.error?.message ?? null;

  const { checks, percent } = useMemo(() => {
    const facts = data?.facts;
    const hasUnlinkedProject = blockers.some((b) => b.code === "project_without_form");
    const isNeedMet = (need: ChecklistNeed): boolean => {
      if (!facts) return false;
      switch (need) {
        case "projects":
          return facts.projectCount > 0;
        case "assignments":
          return facts.assignmentCount > 0;
        case "sessions":
          return facts.sessionCount > 0;
        case "linkage":
          return facts.assignmentCount > 0 && !hasUnlinkedProject;
      }
    };
    // Sem resposta do backend (erro na consulta) não dá para afirmar "atendido": sem blockers
    // a lista inteira sairia como ok enquanto o percent ficava em 0.
    const unknownDetail = data ? null : (errorMessage ?? "Não foi possível verificar agora.");
    const list = CHECKLIST.filter((g) => !g.onlyWhenSessionAssigned || sessionMode === "assigned").map(
      (group): EventPublishReadinessCheck => {
        if (unknownDetail) return { key: group.key, label: group.label, satisfied: false, detail: unknownDetail };
        const issue = blockers.find((b) => group.codes.includes(b.code));
        if (issue) return { key: group.key, label: group.label, satisfied: false, detail: issue.message };
        if (group.needs && !isNeedMet(group.needs)) {
          return { key: group.key, label: group.label, satisfied: false, detail: NEED_DETAIL[group.needs] };
        }
        return { key: group.key, label: group.label, satisfied: true };
      },
    );
    const satisfied = list.filter((c) => c.satisfied).length;
    return {
      checks: list,
      percent: list.length === 0 ? 100 : Math.round((satisfied / list.length) * 100),
    };
  }, [blockers, sessionMode, data, errorMessage]);

  const refresh = useCallback(async () => {
    const result = await refetch();
    return result.data?.data ?? null;
  }, [refetch]);

  return {
    // Sem dados ainda (carregando/erro) NÃO libera: o botão só fica "pronto" com confirmação do backend.
    canPublish: data ? data.canPublish : false,
    reasons: blockers.map((b) => b.message),
    blockers,
    warnings,
    checks,
    percent: data ? percent : 0,
    schedule: data?.schedule ?? null,
    timezone: data?.timezone ?? null,
    isLoading: query.isLoading,
    isReady: data !== null,
    refresh,
  };
}

export default useEventPublishReadiness;
