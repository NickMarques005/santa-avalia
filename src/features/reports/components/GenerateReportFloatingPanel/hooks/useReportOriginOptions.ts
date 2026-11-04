import { useMemo } from "react";
import { LuBookOpen, LuClipboardCheck, LuFolderOpen } from "react-icons/lu";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ReportType } from "@/features/reports/types/report.types";
import {
  getEvaluationOriginStatus,
  getProjectOriginStatus,
  type ReportOriginStatusInfo,
} from "@/features/reports/constants/reportOriginStatus";
import { useListEventProjects } from "@/features/projects/services/useListEventProjects.api";
import { useListEventDisciplines } from "@/features/disciplines/services/useListEventDisciplines.api";
import {
  useListReportEvaluationOrigins,
  type ReportEvaluationOrigin,
} from "@/features/reports/services/useListReportEvaluationOrigins.api";

// Teto de itens carregados pro dropdown — o backend pagina; um evento com
// mais projetos/disciplinas/avaliações que isso precisaria de busca
// server-side no dropdown (SelectDropdown não tem), fora do escopo desta rodada.
const ORIGIN_OPTIONS_LIMIT = 100;

export interface UseReportOriginOptionsParams {
  eventId: string;
  type: ReportType;
  // RDN §5.1 — geração restrita do avaliador: a origem `evaluation` vem só das
  // próprias avaliações (`/evaluations/mine`), não da visão de gestão.
  restricted?: boolean;
}

// Opção do dropdown + aviso (passo 2) quando a origem não tem avaliação concluída.
export interface ReportOriginOption extends SelectDropdownOption<string> {
  warning?: string;
}

export interface UseReportOriginOptionsResult {
  options: ReportOriginOption[];
  isLoading: boolean;
  isError: boolean;
}

// "Avaliador: Ana · Formulário X · Rodada 2" — só o que existir; no modo
// restrito o avaliador é sempre o próprio usuário, então o nome some.
const buildEvaluationDescription = (
  evaluation: ReportEvaluationOrigin,
  restricted: boolean,
): string | undefined =>
  [
    !restricted && evaluation.evaluatorName ? `Avaliador: ${evaluation.evaluatorName}` : null,
    evaluation.formTitle,
    evaluation.round > 1 ? `Rodada ${evaluation.round}` : null,
  ]
    .filter(Boolean)
    .join(" · ") || undefined;

const statusFields = (info?: ReportOriginStatusInfo) => ({ badge: info?.badge, warning: info?.warning });

// Opções do "Filtro de origem" (passo 2) por tipo de relatório — RDN §2:
// project → projetos do evento, comparative → disciplinas (opcional),
// evaluation → avaliações. `event` não escolhe nada.
export function useReportOriginOptions({
  eventId,
  type,
  restricted = false,
}: UseReportOriginOptionsParams): UseReportOriginOptionsResult {
  const projectsQuery = useListEventProjects({
    eventId,
    limit: ORIGIN_OPTIONS_LIMIT,
    enabled: type === "project",
  });
  const disciplinesQuery = useListEventDisciplines({
    eventId,
    limit: ORIGIN_OPTIONS_LIMIT,
    enabled: type === "comparative",
  });
  const evaluationsQuery = useListReportEvaluationOrigins({
    eventId,
    restricted,
    limit: ORIGIN_OPTIONS_LIMIT,
    enabled: type === "evaluation",
  });

  return useMemo(() => {
    switch (type) {
      case "project":
        return {
          options: (projectsQuery.data?.data ?? []).map((project) => ({
            value: project.id,
            label: project.name,
            icon: LuFolderOpen,
            ...statusFields(getProjectOriginStatus(project.status)),
          })),
          isLoading: projectsQuery.isLoading,
          isError: projectsQuery.isError,
        };
      case "comparative":
        return {
          options: (disciplinesQuery.data?.data ?? []).map((discipline) => ({
            value: discipline.id,
            label: discipline.name,
            icon: LuBookOpen,
          })),
          isLoading: disciplinesQuery.isLoading,
          isError: disciplinesQuery.isError,
        };
      case "evaluation":
        return {
          options: (evaluationsQuery.data?.data ?? []).map((evaluation) => ({
            value: evaluation.id,
            label: evaluation.projectName ?? "Projeto removido",
            description: buildEvaluationDescription(evaluation, restricted),
            icon: LuClipboardCheck,
            ...statusFields(getEvaluationOriginStatus(evaluation.status)),
          })),
          isLoading: evaluationsQuery.isLoading,
          isError: evaluationsQuery.isError,
        };
      default:
        return { options: [], isLoading: false, isError: false };
    }
  }, [
    type,
    restricted,
    projectsQuery.data,
    projectsQuery.isLoading,
    projectsQuery.isError,
    disciplinesQuery.data,
    disciplinesQuery.isLoading,
    disciplinesQuery.isError,
    evaluationsQuery.data,
    evaluationsQuery.isLoading,
    evaluationsQuery.isError,
  ]);
}

export default useReportOriginOptions;
